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

/** What the widgets of a kind of product need, see `@marketplace/server/kinds`. */
export const PRODUCT = [
  'product/facts',
  'product/labels',
  'product/records',
  'product/scales',
  'product/checklists',
  'product/compatibility',
  'product/sizes',
  'product/calculators',
] as const;

/** Who is behind the market. */
export const COMPANY = [
  'company-site/home',
  'company-site/about',
  'company-site/press',
] as const;

/** Everything for people who sell. */
export const SELLING = ['selling/*', 'insights/*'] as const;

export const TALKING = ['communication/*'] as const;

/** More about an account than signing in. */
export const MEMBERS = ['account/addresses', 'account/verification'] as const;

/** What the people who run a market work with. */
export const RUNNING = [
  'studio/*',
  'content/*',
  'analytics/*',
  'operations/*',
  'automation/*',
] as const;
