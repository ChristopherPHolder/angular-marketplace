const NOWHERE = 'https://nowhere.invalid';

/**
 * Where to go back to after signing in or paying. The address comes from the
 * query, so anyone can put another site there. Only paths of this app pass.
 */
export function safeReturnUrl(
  url: string | null | undefined,
  fallback = '/',
): string {
  if (!url?.startsWith('/')) return fallback;
  const parsed = parse(url, NOWHERE);
  if (parsed?.origin !== NOWHERE) return fallback;
  const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
  // `/.//evil.example` is a path here, but becomes another site once cleaned up.
  return path.startsWith('//') ? fallback : path;
}

/** For links people write themselves, such as a seller's website. Refuses `javascript:`. */
export function safeWebsite(url: string): string | undefined {
  const text = url.trim();
  const parsed = parse(
    /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`,
  );
  const isWebsite =
    (parsed?.protocol === 'https:' || parsed?.protocol === 'http:') &&
    parsed.hostname.includes('.') &&
    !parsed.username;
  return isWebsite ? parsed.href : undefined;
}

/** The part people recognize: `shop.example` for `https://www.shop.example/a?b=1`. */
export function siteName(url: string): string {
  return parse(url)?.hostname.replace(/^www\./, '') ?? '';
}

function parse(url: string, base?: string): URL | undefined {
  return URL.canParse(url, base) ? new URL(url, base) : undefined;
}
