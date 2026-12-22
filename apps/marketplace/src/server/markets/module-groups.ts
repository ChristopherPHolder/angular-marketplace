/**
 * Domains that usually go together, so a market can say in a few words what it
 * does. What is always on, and what others need, `expandModules()` adds.
 */
export const BROWSING = [
  'discovery/categories',
  'discovery/collections',
  'discovery/recommendations',
  'discovery/guides',
  'discovery/saved',
  'discovery/compare',
  'search/saved-searches',
  'search/guided-search',
  'listing/questions',
  'listing/reviews',
  'listing/condition',
  'blocks/*',
] as const;

/** A bag, a till and what comes after it. */
export const SHOPPING = [
  'purchase/bag',
  'purchase/checkout',
  'purchase/vouchers',
  'listing/availability',
  'listing/variants',
  'orders/*',
] as const;

/** Everything for people who sell, except paid advertising. */
export const SELLING = ['selling/*', 'insights/*', 'earnings/*'] as const;

export const TALKING = ['communication/*'] as const;

/** More about an account than signing in. */
export const MEMBERS = [
  'account/addresses',
  'account/activity',
  'account/verification',
] as const;

/** What the people who run a market work with. */
export const RUNNING = ['studio/*', 'analytics/*', 'operations/*'] as const;
