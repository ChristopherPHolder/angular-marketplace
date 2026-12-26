import type { MenuPlace, MenuSection } from '@marketplace/core/navigation/ui';

interface SellerSection extends MenuSection {
  readonly label: string;
}

const section = (
  label: string,
  places: Readonly<Record<string, string>>,
): SellerSection => ({
  label,
  places: Object.entries(places).map(([path, label]) => ({ path, label })),
});

/** What sellers need most comes first. A test of the app opens each of them. */
export const SELLER_PLACES: readonly SellerSection[] = [
  section('Every day', {
    'selling/overview': 'Seller home',
    'selling/editor': 'Sell something',
    'selling/inventory': 'My listings',
    'selling/sales': 'Sales',
    'selling/offers-received': 'Offers',
    'selling/returns-received': 'Returns',
    'selling/reputation': 'Reviews',
  }),
  section('Numbers', {
    'insights/summary': 'How it is going',
    'insights/revenue': 'Revenue',
    'insights/traffic': 'Traffic',
    'insights/conversion': 'Sales funnel',
    'insights/visibility': 'Visibility',
    'insights/search-terms': 'Search terms',
    'insights/engagement': 'Engagement',
    'insights/customers': 'Customers',
    'insights/benchmarks': 'Shops like yours',
    'insights/ad-impact': 'Ad impact',
    'insights/forecasts': 'Forecasts',
    'insights/alerts': 'Alerts',
    'insights/exports': 'Exports',
  }),
  section('Sell more', {
    'selling/promotions': 'Promotions',
    'selling/repricing': 'Pricing rules',
    'advertising/campaigns': 'Ad campaigns',
    'advertising/boosts': 'Boost a listing',
    'advertising/creatives': 'Creatives',
    'advertising/budgets': 'Budgets',
    'advertising/reports': 'Ad report',
    'seller-success/growth-advisor': 'Growth opportunities',
    'seller-success/listing-quality': 'Listings to improve',
    'seller-success/academy': 'Lessons',
  }),
  section('Money', {
    'earnings/balance': 'Balance',
    'earnings/payouts': 'Payouts',
    'earnings/fees': 'Fees',
    'earnings/statements': 'Statements',
    'earnings/tax-reports': 'Tax reports',
    'earnings/seller-credit': 'Credit',
    'seller-success/fee-estimator': 'Estimate my fees',
  }),
  section('My shop', {
    'selling/shopfront': 'Shopfront',
    'selling/shipping': 'Shipping',
    'selling/team': 'Team',
    'selling/plans': 'Seller plans',
    'seller-success/holidays': 'Holidays',
    'seller-success/verification': 'Verification',
    'seller-success/permits': 'Permits',
  }),
  section('Help for sellers', {
    'seller-success/home': 'Seller tasks',
    'seller-success/account-health': 'Account health',
    'seller-success/service-levels': 'Service levels',
    'seller-success/policy-center': 'Selling policies',
    'seller-success/seller-support': 'Support',
  }),
];

/** The groups with something this person may open here. */
export const sellerSections = (
  mayOpen: (place: MenuPlace) => boolean,
): readonly SellerSection[] =>
  SELLER_PLACES.map(({ label, places }) => ({
    label,
    places: places.filter(mayOpen),
  })).filter(({ places }) => places.length);
