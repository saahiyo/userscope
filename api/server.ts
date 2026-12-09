import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { createScanResponse } from '../lib/osint/scanResponse';

const allowedOrigins = new Set((process.env.SCAN_API_ALLOWED_ORIGINS || 'http://localhost:3000')
  .split(',').map((value) => new URL(value.trim()).origin));
const clientIpHeader = process.env.SCAN_API_CLIENT_IP_HEADER?.trim().toLowerCase();
const port = Number(process.env.PORT ?? 8787);

createServer(async (request, response) => {
  const cancellation = new AbortController();
  response.once('close', () => cancellation.abort());
  response.setHeader('Vary', 'Origin');

  if (request.headers.origin) {
    if (!allowedOrigins.has(request.headers.origin)) {
      response.writeHead(403).end('Origin not allowed');
      return;
    }
    response.setHeader('Access-Control-Allow-Origin', request.headers.origin);
  }

  try {
    const url = new URL(request.url ?? '/', 'http://localhost');
    if (url.pathname !== '/api/search/stream') {
      response.writeHead(404).end('Not found');
      return;
    }
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' }).end('Method not allowed');
      return;
    }

    const proxyIp = clientIpHeader ? request.headers[clientIpHeader] : undefined;
    const clientIp = typeof proxyIp === 'string' && isIP(proxyIp)
      ? proxyIp
      : request.socket.remoteAddress ?? 'unknown';
    const result = createScanResponse(url, clientIp, cancellation.signal);
    response.writeHead(result.status, Object.fromEntries(result.headers));
    response.flushHeaders();
    if (result.body) {
      await pipeline(Readable.fromWeb(result.body as NodeReadableStream<Uint8Array>), response);
    } else {
      response.end();
    }
  } catch (error) {
    if (cancellation.signal.aborted) return;
    console.error('Scan API request failed', error);
    if (response.headersSent) response.destroy();
    else response.writeHead(500).end('Internal server error');
  }
}).listen(port, () => console.log(`UserScope scan API listening on port ${port}`));
