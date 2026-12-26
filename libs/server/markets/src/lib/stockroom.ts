import { grocery } from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  PRODUCT,
  FOUR_EYES,
  RUNNING,
  SELLING,
  SHOPPING,
} from './module-groups';
import {
  DETAILS,
  HOW_IT_WORKS,
  LANDING,
  greeting,
  labelled,
  section,
} from './page-parts';
import { POINTS_PAGES } from './personal-pages';
import { tradeCounter } from './presets';

/** Food by the pallet, for shops and kitchens. */
export const stockroom: MarketDefinition = {
  description: 'Groceries by the case and the pallet, for shops and kitchens.',
  preset: tradeCounter,
  configuration: {
    market: 'stockroom',
    name: 'Stockroom',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#0b5a9c',
      'color-on-primary': '#ffffff',
      'color-background': '#ffffff',
      'color-surface': '#eff3f7',
      'color-text': '#14202b',
      'color-text-muted': '#4d5d6b',
      'color-border': '#cbd5de',
      'color-focus': '#9a4d00',
      radius: '4px',
      shadow: '0 1px 6px rgb(20 32 43 / 16%)',
      'font-body': 'system-ui, "Segoe UI", sans-serif',
      'font-heading': 'system-ui, "Segoe UI", sans-serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Look up what you need, order by the case or the pallet, and choose a day for the delivery. You get one bill for all of it.',
      'What are you looking for?': 'Product, brand or barcode',
      'Add to bag': 'Add to order',
    },
    modules: [
      ...BROWSING,
      ...COMPANY,
      ...PRODUCT,
      ...SHOPPING,
      ...SELLING,
      ...MEMBERS,
      ...RUNNING,
      ...FOUR_EYES,
      'discovery/deals',
      'discovery/trends',
      'search/number-search',
      'purchase/subscriptions',
      'account/loyalty',
    ],
    // One bill for each business, so it has to be known.
    selling: { checkout: { guests: false } },
    catalog: {
      grocery,
    },
    navigation: [
      { label: 'Overview', path: '', icon: 'home' },
      { label: 'Products', path: 'search/results', icon: 'list' },
      {
        label: 'Orders',
        path: 'orders/overview',
        icon: 'receipt',
        module: 'orders/overview',
      },
      {
        label: 'Look up a number',
        path: 'search/number-search',
        icon: 'search',
        module: 'search/number-search',
      },
    ],
    pages: {
      ...POINTS_PAGES,
      [LANDING]: greeting({
        title: 'Fill the shelves',
        text: 'Groceries by the case and the pallet, at prices for shops and kitchens.',
      }),
      [DETAILS]: {
        template: 'compact',
        slots: {
          main: [
            section('tabs', [
              labelled('Details', 'listing/details/specifications'),
            ]),
          ],
        },
      },
    },
    notifications: [
      { topic: 'order.shipped', show: 'toast' },
      { topic: 'order.cancelled', show: 'banner' },
      { topic: 'listing.price-dropped', show: 'inbox' },
    ],
  },
  // Everything it sells is in the shop system it had before this market.
  sources: {
    listing: [{ use: 'commerce-platform' }],
    category: [{ use: 'commerce-platform' }],
    collection: [{ use: 'commerce-platform' }],
    promotion: [{ use: 'commerce-platform' }],
    // Shops sign in with the account their company gave them.
    authentication: [{ use: 'identity-provider' }],
    metric: [{ use: 'data-warehouse' }],
  },
};
