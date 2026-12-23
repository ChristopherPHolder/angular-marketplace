import { shoe } from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  PRODUCT,
  RUNNING,
  SELLING,
  SHOPPING,
} from './module-groups';
import {
  DETAILS,
  HOW_IT_WORKS,
  LANDING,
  greeting,
  section,
  sections,
} from './page-parts';
import { POINTS_PAGES } from './personal-pages';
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
      ...PRODUCT,
      ...SHOPPING,
      ...SELLING,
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
      shoe,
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
      ...POINTS_PAGES,
      [LANDING]: {
        slots: {
          ...greeting({
            title: 'Sneakers, checked by hand',
            text: 'Pairs from collectors and small shops. We look at each one before it goes to you.',
          }).slots,
          main: [
            // Who comes back wants to know where their pair is.
            {
              ...section('columns', [
                'orders/history/latest-order',
                'discovery/saved/favourites-strip',
              ]),
              when: { signedIn: true },
            },
            {
              ...section('stack', [
                'discovery/recommendations/picked-for-your-group',
              ]),
              when: { signedIn: true },
            },
            section('stack', ['discovery/categories/category-grid']),
            section('stack', ['blocks/listings/listing-carousel']),
            section('stack', ['discovery/collections/collection-grid']),
          ],
          extra: [
            section('stack', ['discovery/landing/trust-strip']),
            // With an account, news is among the preferences.
            {
              ...section('stack', ['discovery/landing/newsletter-signup']),
              when: { signedIn: false },
            },
          ],
        },
      },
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
            sections('accordion', [
              {
                ...section('stack', [
                  'listing/details/description',
                  'listing/details/specifications',
                ]),
                label: 'About this pair',
              },
              {
                ...section('stack', [
                  'listing/reviews/rating-summary',
                  'listing/reviews/review-list',
                ]),
                label: 'Reviews',
              },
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
