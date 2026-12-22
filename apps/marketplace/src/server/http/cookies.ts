import { Request } from 'express';

/** One cookie of a request. Broken ones don't exist. */
export function readCookie(request: Request, name: string): string | undefined {
  const start = `${name}=`;
  const value = (request.headers.cookie ?? '')
    .split(/;\s*/)
    .find((cookie) => cookie.startsWith(start))
    ?.slice(start.length);
  try {
    return value ? decodeURIComponent(value) : undefined;
  } catch {
    return undefined;
  }
}
