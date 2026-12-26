/** The ways people find a market. */
export const CAME_FROM = [
  'search-engines',
  'social-media',
  'newsletter',
  'ads',
  'other-sites',
  'direct',
] as const;

export type CameFrom = (typeof CAME_FROM)[number];

const SEARCH_ENGINES =
  /(^|\.)(google|bing|duckduckgo|ecosia|yahoo|qwant|startpage|baidu|yandex)\./;
const SOCIAL_MEDIA =
  /(^|\.)(facebook|instagram|threads|tiktok|pinterest|linkedin|reddit|twitter|youtube|whatsapp)\.|^(x\.com|t\.co|lnkd\.in|t\.me|bsky\.app)$/;

/**
 * How somebody got here, from the first address they opened and the page that
 * had the link. Only the kind of place is kept, and never the place itself.
 *
 * @param referrer empty when they typed the address or used a bookmark
 */
export function cameFrom(address: string, referrer: string): CameFrom {
  const { host, searchParams } = new URL(address);
  const medium = searchParams.get('utm_medium') ?? '';
  if (/^(cpc|ppc|paid|display|ads?)/.test(medium) || searchParams.has('gclid'))
    return 'ads';
  if (/^(e-?mail|newsletter)/.test(medium)) return 'newsletter';
  if (medium.startsWith('social')) return 'social-media';

  const from = URL.canParse(referrer) ? new URL(referrer).host : '';
  // Another tab of ours says nothing about the first one.
  if (!from || from === host) return 'direct';
  if (SEARCH_ENGINES.test(from)) return 'search-engines';
  return SOCIAL_MEDIA.test(from) ? 'social-media' : 'other-sites';
}
