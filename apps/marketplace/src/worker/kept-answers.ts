/** Cookies that change nothing for somebody who isn't signed in. */
const SAME_FOR_ALL = ['visitor', 'XSRF-TOKEN'];

/** What a page loads that says the same to everybody who isn't signed in. */
const SHARED =
  /^\/api\/markets\/([^/]+)\/(?:articles|campaigns|categories|configuration|guides|listings|search|sellers|texts)(?:\/|$)/;

/** Seconds an answer counts as new. After that, one visitor makes Cloudflare ask again. */
const NEW_FOR = 60;

/**
 * The market whose kept answers may do for this request. None when something in
 * it could make the answer somebody's own: then it has to be made for them.
 */
export function marketOfShared(request: Request): string | undefined {
  const { headers, method, url } = request;
  if (method !== 'GET' && method !== 'HEAD') return undefined;
  if (headers.has('authorization') || headers.has('x-market')) return undefined;
  if (!cookieNames(headers).every((name) => SAME_FOR_ALL.includes(name))) {
    return undefined;
  }
  const { pathname } = new URL(url);
  if (!/^\/(?:api|mcp|\.well-known)(?:\/|$)/.test(pathname)) {
    return pathname.split('/')[1];
  }
  return SHARED.exec(pathname)?.[1];
}

/** The same request from somebody nobody knows, so nothing of theirs is kept. */
export function fromAnybody(request: Request): Request {
  const headers = new Headers(request.headers);
  headers.delete('cookie');
  return new Request(request, { headers });
}

/**
 * Tells Cloudflare, and nobody else, how long to keep an answer.
 * @param minutes how old it may get before somebody has to wait for a new one
 */
export function keptFor(minutes: number, response: Response): Response {
  const isShared =
    response.status === 200 && !response.headers.has('set-cookie');
  const answer = new Response(response.body, response);
  answer.headers.set(
    'cloudflare-cdn-cache-control',
    isShared && minutes
      ? `public, max-age=${NEW_FOR}, stale-while-revalidate=${minutes * 60}`
      : 'no-store',
  );
  return answer;
}

const cookieNames = (headers: Headers): readonly string[] =>
  (headers.get('cookie') ?? '')
    .split(';')
    .map((cookie) => cookie.split('=', 1)[0].trim())
    .filter(Boolean);
