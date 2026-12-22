import { attribute } from './catalog-parts';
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
import { cleanShop } from './presets';

/** Sneakers, new and worn once. */
export const solestead: MarketDefinition = {
  description: 'Sneakers from collectors and small shops, checked by hand.',
  preset: cleanShop,
  configuration: {
    market: 'solestead',
    name: 'Solestead',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#cf3600',
      'color-on-primary': '#ffffff',
      'color-background': '#ffffff',
      'color-surface': '#f5f4f1',
      'color-text': '#141413',
      'color-text-muted': '#5c5b56',
      'color-border': '#dddbd4',
      'color-focus': '#1450d2',
      radius: '2px',
      shadow: '0 8px 24px rgb(20 20 19 / 10%)',
      'font-body': '"Helvetica Neue", Arial, sans-serif',
      'font-heading': '"Avenir Next", "Helvetica Neue", Arial, sans-serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Find your size, buy at the price or make an offer. Every pair comes to us first, and to you once we know it is real.',
      'What are you looking for?': 'Model, brand or size',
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
      'listing/pricing',
      'purchase/offers',
      'purchase/gift-cards',
      'account/loyalty',
    ],
    catalog: {
      shoe: {
        label: 'Sneakers',
        attributes: [
          attribute('kind', 'Kind', 'single-choice', {
            options: ['Running', 'Basketball', 'Skate', 'Everyday', 'Trail'],
            filter: 'list',
            onCard: true,
            required: true,
          }),
          attribute('brand', 'Brand', 'person-or-company', {
            settings: { who: 'brand' },
            filter: 'list',
          }),
          attribute('size', 'Size', 'size', {
            options: [
              '36',
              '37',
              '38',
              '39',
              '40',
              '41',
              '42',
              '43',
              '44',
              '45',
            ],
            filter: 'list',
            onCard: true,
            required: true,
          }),
          attribute('width', 'Width', 'single-choice', {
            options: ['Narrow', 'Normal', 'Wide'],
            filter: 'list',
          }),
          attribute('colour', 'Colour', 'colour', { filter: 'list' }),
          attribute('condition', 'Condition', 'grade', {
            options: ['New with box', 'New without box', 'Worn once', 'Worn'],
            filter: 'list',
            onCard: true,
          }),
          attribute('released', 'Released', 'number', {
            settings: { format: 'year' },
            filter: 'range',
          }),
          attribute('retail-price', 'Price when new', 'price'),
          attribute('upper', 'Upper', 'composition', { group: 'Made of' }),
          attribute('sole', 'Sole', 'single-choice', {
            options: ['Foam', 'Air', 'Gum rubber'],
            group: 'Made of',
            filter: 'list',
          }),
          attribute('weight', 'Weight of one shoe', 'measurement', {
            unit: 'g',
            group: 'Made of',
          }),
          attribute('box', 'Original box', 'yes-or-no', {
            filter: 'yes-no',
            group: 'What comes with it',
          }),
          attribute('laces', 'Spare laces', 'yes-or-no', {
            group: 'What comes with it',
          }),
          attribute('style-code', 'Style code', 'text', {
            settings: { format: 'code' },
            group: 'Proof',
          }),
          attribute('checked', 'Checked by', 'certificate', { group: 'Proof' }),
        ],
      },
    },
    navigation: [
      { label: 'New in', path: '', icon: 'home' },
      { label: 'All sneakers', path: 'search/results', icon: 'grid' },
      {
        label: 'Collections',
        path: 'discovery/collections',
        icon: 'sparkles',
        module: 'discovery/collections',
      },
      {
        label: 'Deals',
        path: 'discovery/deals',
        icon: 'tag',
        module: 'discovery/deals',
      },
      {
        label: 'Saved',
        path: 'discovery/saved',
        icon: 'heart',
        module: 'discovery/saved',
      },
    ],
    pages: {
      [LANDING]: greeting({
        title: 'Sneakers, checked by hand',
        text: 'Pairs from collectors and small shops. We look at each one before it goes to you.',
      }),
      [DETAILS]: {
        template: 'two-columns',
        slots: {
          summary: [
            section('stack', [
              'listing/details/key-facts',
              'listing/variants/variant-picker',
              'purchase/bag/buy-box',
              'purchase/offers/offer-button',
            ]),
          ],
          main: [
            section('accordion', [
              labelled('About this pair', 'listing/details/description'),
              labelled('Details', 'listing/details/specifications'),
              labelled('Reviews', 'listing/reviews/review-list'),
            ]),
          ],
        },
      },
    },
    notifications: [
      { topic: 'offer.received', show: 'toast' },
      { topic: 'offer.accepted', show: 'banner' },
      { topic: 'listing.price-dropped', show: 'toast' },
      { topic: 'order.shipped', show: 'toast' },
      { topic: 'review.posted', show: 'inbox' },
    ],
  },
  // Its shoes come from the demo; finding, paying, sending and reviews from
  // those who do that.
  sources: {
    search: [{ use: 'search-engine' }],
    payment: [{ use: 'payment-provider' }],
    payout: [{ use: 'payment-provider' }],
    invoice: [{ use: 'payment-provider' }],
    shipment: [{ use: 'shipping-provider' }],
    review: [{ use: 'review-provider' }],
    question: [{ use: 'review-provider' }],
  },
};
