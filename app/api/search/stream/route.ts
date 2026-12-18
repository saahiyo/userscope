import type { NextRequest } from 'next/server';
import { getScanStreamUrl } from '@/lib/osint/scanUrl';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const externalOrigin = process.env.NEXT_PUBLIC_SCAN_API_ORIGIN?.trim();
  if (externalOrigin && new URL(externalOrigin).origin !== url.origin) {
    return Response.redirect(getScanStreamUrl(externalOrigin, url.searchParams), 307);
  }

  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0].trim()
    || request.headers.get('x-real-ip')?.trim()
    || '127.0.0.1';
  const { createScanResponse } = await import('@/lib/osint/scanResponse');
  return createScanResponse(url, clientIp, request.signal);
}
