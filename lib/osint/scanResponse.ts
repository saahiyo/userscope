import { checkRateLimit, releaseActiveScan } from '../security/rateLimiter';
import { validateUsername } from '../security/inputValidation';
import { runDynamicOsintScan } from './dynamicScanner';

export function createScanResponse(url: URL, clientIp: string, signal: AbortSignal): Response {
  const rateLimit = checkRateLimit(clientIp, {
    windowMs: 60_000,
    maxRequests: 10,
    maxConcurrent: 2,
  });

  if (!rateLimit.success) {
    return Response.json({ error: rateLimit.error }, {
      status: 429,
      headers: {
        'Retry-After': Math.ceil(rateLimit.resetMs / 1000).toString(),
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
      },
    });
  }

  const validation = validateUsername(url.searchParams.get('username'));
  if (!validation.valid) {
    releaseActiveScan(clientIp);
    return Response.json({ error: validation.error }, { status: 400 });
  }

  const platform = url.searchParams.get('platform') || url.searchParams.get('target_platform') || undefined;
  const cancellation = new AbortController();
  const scanSignal = AbortSignal.any([signal, cancellation.signal]);
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        await runDynamicOsintScan(validation.sanitized, (event) => {
          if (!scanSignal.aborted) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
          }
        }, scanSignal, platform);
      } catch (error) {
        if (!scanSignal.aborted) {
          console.error('Scan failed', error);
          controller.enqueue(encoder.encode('data: {"type":"error","message":"An error occurred during scanning"}\n\n'));
        }
      } finally {
        releaseActiveScan(clientIp);
        if (!cancellation.signal.aborted) controller.close();
      }
    },
    cancel() {
      cancellation.abort();
    },
  });

  return new Response(body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
