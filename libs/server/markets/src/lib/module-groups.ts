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
  'company-site/careers',
  'company-site/pricing',
  'company-site/contact',
] as const;

/** Everything for people who sell. */
export const SELLING = ['selling/*', 'insights/*'] as const;

/** More about an account than signing in. */
export const MEMBERS = ['account/addresses'] as const;

/** What people read. Not `content/*`: only some markets want approvals. */
export const CONTENT = [
  'content/articles',
  'content/page-builder',
  'content/pages',
  'content/media',
] as const;

/** Nothing goes online before somebody else has read it. */
export const FOUR_EYES = ['content/approvals'] as const;

/** What the people who run a market work with. */
export const RUNNING = [
  'company-site/applications',
  'studio/*',
  ...CONTENT,
  'analytics/*',
  'operations/*',
  'automation/*',
] as const;
