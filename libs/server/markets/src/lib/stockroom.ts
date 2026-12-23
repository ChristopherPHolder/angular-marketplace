import { attribute } from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  RUNNING,
  SELLING,
  SHOPPING,
  TALKING,
} from './module-groups';
import {
  DETAILS,
  HOW_IT_WORKS,
  LANDING,
  greeting,
  labelled,
  section,
} from './page-parts';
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
      ...SHOPPING,
      ...SELLING,
      ...TALKING,
      ...MEMBERS,
      ...RUNNING,
      'discovery/deals',
      'discovery/trends',
      'search/number-search',
      'purchase/subscriptions',
      'account/organizations',
      'account/loyalty',
    ],
    catalog: {
      grocery: {
        label: 'Groceries',
        attributes: [
          attribute('shelf', 'Shelf', 'single-choice', {
            options: ['Dry goods', 'Dairy', 'Fresh', 'Drinks', 'Frozen'],
            filter: 'list',
            required: true,
          }),
          attribute('brand', 'Brand', 'person-or-company', {
            settings: { who: 'brand' },
            filter: 'list',
            onCard: true,
          }),
          attribute('per-kilo', 'Price per kilogram', 'price', {
            settings: { per: ['kg'] },
            onCard: true,
          }),
          attribute('case-size', 'In one case', 'number', {
            settings: { format: 'count' },
            filter: 'range',
            onCard: true,
          }),
          attribute('minimum-order', 'Smallest order', 'number', {
            settings: { format: 'count' },
            group: 'Ordering',
          }),
          attribute('lead-time', 'Days until it arrives', 'number', {
            group: 'Ordering',
          }),
          attribute('barcode', 'Barcode', 'barcode', { group: 'Ordering' }),
          attribute('case-weight', 'Weight of a case', 'measurement', {
            unit: 'kg',
            settings: {
              note: 'Takes two people to carry',
              noteFrom: 25,
              noteTo: 100,
            },
            group: 'Ordering',
          }),
          attribute('best-before', 'Best before', 'date', { filter: 'range' }),
          attribute('origin', 'From', 'country', { filter: 'list' }),
          attribute('diet', 'Good for', 'multiple-choice', {
            options: ['Vegan', 'Vegetarian', 'Gluten-free', 'Lactose-free'],
            filter: 'list',
            group: 'What is in it',
          }),
          attribute('nutrition', 'Nutrition', 'table', {
            settings: {
              columns: [
                {
                  label: 'Nutrient',
                  options: [
                    'Energy',
                    'Fat',
                    'of which saturates',
                    'Carbohydrates',
                    'of which sugars',
                    'Fibre',
                    'Protein',
                    'Salt',
                  ],
                  required: true,
                },
                { label: 'Per 100 g', required: true },
                {
                  label: 'Of what an adult needs in a day',
                  type: 'number',
                  unit: '%',
                },
              ],
            },
            group: 'What is in it',
          }),
          attribute('organic', 'Organic', 'yes-or-no', {
            filter: 'yes-no',
            group: 'What is in it',
          }),
          attribute('volume', 'Volume', 'measurement', { unit: 'l' }),
          attribute('certificates', 'Certificates', 'certificate', {
            options: ['Food safety', 'Organic farming'],
          }),
        ],
      },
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
