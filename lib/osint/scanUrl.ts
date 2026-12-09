export function getScanStreamUrl(origin: string | undefined, params: URLSearchParams): string {
  const path = `/api/search/stream?${params}`;
  return origin ? new URL(path, origin).href : path;
}

export function getBrowserScanUrl(username: string, platform?: string | null): string {
  const params = new URLSearchParams({ username });
  if (platform) params.set('platform', platform);
  return getScanStreamUrl(process.env.NEXT_PUBLIC_SCAN_API_ORIGIN?.trim(), params);
}
