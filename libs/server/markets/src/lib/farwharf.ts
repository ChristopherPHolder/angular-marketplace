import type {
  Condition,
  Options,
  Section,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import {
  art,
  electronics,
  fashion,
  furniture,
  grocery,
  homeDecor,
  kitchen,
  shoe,
  sportToy,
  tool,
  watch,
} from '@marketplace/server/kinds';
import { FARWHARF_WORDS } from './farwharf-words';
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
  ASK_THE_SELLER,
  BECAUSE_YOU_LOOKED,
  DETAILS,
  HOW_IT_WORKS,
  LANDING,
  SEEN_BEFORE,
  labelled,
  section,
  widget,
} from './page-parts';
import { denseMarketplace } from './presets';

/** What takes turns at the top of the front page. */
const SLIDES = [
  {
    title: 'Everything, from everywhere',
    text: 'Eleven departments, and sellers from many countries. We bring it to your door.',
    link: 'search/results',
    picture: '/demo/goods/vintage-suitcase-stickers-front.avif',
  },
  {
    title: 'It gets dark early',
    text: 'Lamps, lanterns and candles for long evenings.',
    link: 'search/results?f.type=home-decor',
    picture: '/demo/goods/lantern-front.avif',
  },
  {
    title: 'Fix it yourself',
    text: 'Tools that have done this before.',
    link: 'search/results?f.type=tool',
    picture: '/demo/goods/drill-side.avif',
  },
  {
    title: 'A chair to stay in',
    text: 'Furniture with a few good years ahead.',
    link: 'search/results?f.type=furniture',
    picture: '/demo/goods/greenchair-front.avif',
  },
];

const card = (name: string, options?: Options, when?: Condition) =>
  widget(name, options, { design: 'picture-card', ...(when ? { when } : {}) });

const panel = (one: WidgetPlacement): Section => ({
  ...section('stack', [one]),
  look: { ground: 'panel' },
});

/** Everything, from everywhere: many departments, sellers in many countries. */
export const farwharf: MarketDefinition = {
  description:
    'One market for everything: eleven departments, sellers from many countries, brought to your door.',
  preset: denseMarketplace,
  configuration: {
    market: 'farwharf',
    name: 'Farwharf',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#2f2bb8',
      'color-on-primary': '#ffffff',
      'color-background': '#f3f4f8',
      'color-surface': '#ffffff',
      'color-text': '#16172b',
      'color-text-muted': '#565a73',
      'color-border': '#d9dbe6',
      'color-danger': '#b3261e',
      'color-focus': '#c2410c',
      radius: '10px',
      'radius-button': '999px',
      'radius-card': '18px',
      shadow: '0 10px 30px -14px rgb(22 23 43 / 28%)',
      'font-body': 'Archivo, "Archivo Stand-in", sans-serif',
      'font-heading': 'Archivo, "Archivo Stand-in", sans-serif',
    },
    frameOptions: { width: 'wide', footer: 'dark' },
    interactions: {
      'opening-a-listing': 'go-to-the-page',
      'adding-to-the-bag': 'fly-to-the-bag',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Find it here, wherever it is. The seller sends it, we watch the way, and your money waits with us until it is with you.',
      'What are you looking for?': 'Lamps, sneakers, a drill, anything',
    },
    translations: FARWHARF_WORDS,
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
      'listing/location',
      'purchase/offers',
      'communication/messages',
      'purchase/taxes',
      'purchase/gift-cards',
      // Goods cross borders here: duties, papers and rules of each country.
      'cross-border/*',
      'shipping-desk/*',
    ],
    catalog: {
      electronics,
      'home-decor': homeDecor,
      furniture,
      shoe,
      kitchen,
      tool,
      fashion,
      watch,
      'sport-toy': sportToy,
      art,
      grocery,
    },
    navigation: [
      { label: 'Home', path: '', icon: 'home' },
      {
        label: 'Departments',
        path: 'discovery/categories',
        icon: 'grid',
        module: 'discovery/categories',
      },
      {
        label: 'Deals',
        path: 'discovery/deals',
        icon: 'tag',
        module: 'discovery/deals',
      },
      {
        label: 'For you',
        path: 'discovery/recommendations',
        icon: 'sparkles',
        module: 'discovery/recommendations',
      },
      {
        label: 'Sell',
        path: 'selling/onboarding',
        icon: 'plus',
        module: 'selling/onboarding',
      },
    ],
    pages: {
      [LANDING]: {
        template: 'shop-window',
        options: { ground: 'none' },
        // The wall of cards says what is new, and more.
        replaces: ['main'],
        slots: {
          hero: [
            section('stack', [
              widget(
                'blocks/heroes/slider-hero',
                { slides: SLIDES },
                {
                  design: 'banner',
                },
              ),
            ]),
          ],
          main: [
            // What is about somebody first. For who is new, the later ones move up.
            section(
              'card-wall',
              [
                card('orders/history/latest-order', {}, { signedIn: true }),
                card('discovery/recommendations/recently-viewed', {
                  title: 'Go on where you left off',
                }),
                widget(
                  'orders/history/buy-again',
                  {},
                  {
                    when: { signedIn: true },
                  },
                ),
                card('discovery/recommendations/picked-for-you', {
                  whenNew: 'hide',
                }),
                card('discovery/recommendations/because-you-looked'),
                card('discovery/saved/favourites-strip', {
                  title: 'You saved these',
                }),
                widget(
                  'search/saved-searches/new-matches',
                  {},
                  {
                    when: { signedIn: true },
                  },
                ),
                card('discovery/recommendations/because-you-looked', {
                  about: 2,
                }),
                widget(
                  'account/access/sign-in-prompt',
                  {
                    title: 'Sign in, and this page is yours',
                    text: 'What you bought, what you saved and what fits you stands right here.',
                  },
                  { design: 'card', when: { signedIn: false } },
                ),
                card('discovery/categories/category-grid', {
                  title: 'Eleven departments',
                  level: 'top',
                }),
                card('discovery/deals/deal-of-the-day', {
                  title: 'Cheaper today',
                }),
                card('blocks/listings/listing-grid', {
                  title: 'Somewhere to sit',
                  type: 'furniture',
                  link: 'search/results?f.type=furniture',
                }),
                card('blocks/listings/listing-grid', {
                  title: 'For the kitchen',
                  type: 'kitchen',
                  link: 'search/results?f.type=kitchen',
                }),
                card('blocks/listings/listing-grid', {
                  title: 'Small things, small prices',
                  show: 'cheapest',
                  link: 'search/results?sort=price',
                }),
                card('blocks/listings/listing-grid', {
                  title: 'Sneakers for every day',
                  type: 'shoe',
                  link: 'search/results?f.type=shoe',
                }),
                card('blocks/listings/listing-grid', {
                  title: 'Just came in',
                  show: 'newest',
                  link: 'search/results?sort=-publishedAt',
                }),
              ],
              { gap: 'medium' },
            ),
            panel({
              widget: 'discovery/recommendations/picked-for-you',
              design: 'carousel',
              options: { count: 16, whenNew: 'hide' },
            }),
            panel(BECAUSE_YOU_LOOKED),
            panel(
              widget('blocks/listings/listing-carousel', {
                title: 'What people save most',
              }),
            ),
            panel(
              widget('discovery/recommendations/because-you-looked', {
                about: 2,
              }),
            ),
            panel(SEEN_BEFORE),
          ],
          extra: [
            section('stack', [
              widget('discovery/landing/trust-strip', {
                title: 'However far it comes',
                topics: [
                  {
                    title: 'Your money waits',
                    text: 'The seller is paid once it is with you.',
                  },
                  {
                    title: 'No surprise at the border',
                    text: 'Count duty and tax before you buy.',
                  },
                  {
                    title: 'You see where it is',
                    text: 'From the seller’s door to yours, on one page.',
                  },
                  {
                    title: 'Thirty days to return',
                    text: 'Send it back when it isn’t what you expected.',
                  },
                ],
              }),
            ]),
          ],
        },
      },
      [DETAILS]: {
        slots: {
          summary: [
            section('stack', [
              'listing/details/key-facts',
              'listing/variants/variant-picker',
              'purchase/bag/buy-box',
              'purchase/offers/offer-button',
              'listing/sellers/seller-card',
              ASK_THE_SELLER,
            ]),
          ],
          main: [
            section('tabs', [
              labelled('Description', 'listing/details/description'),
              labelled('Details', 'listing/details/specifications'),
              labelled('Reviews', 'listing/reviews/review-list'),
              labelled('Questions', 'listing/questions/questions-and-answers'),
              labelled('Duty and tax', 'purchase/taxes/import-duties'),
            ]),
          ],
          related: [
            section('stack', [
              'discovery/recommendations/similar-listings',
              'listing/sellers/more-from-this-seller',
              SEEN_BEFORE,
            ]),
          ],
        },
      },
    },
    notifications: [
      { topic: 'offer.accepted', show: 'toast' },
      { topic: 'offer.received', show: 'toast' },
      { topic: 'message.received', show: 'toast' },
      { topic: 'order.shipped', show: 'toast' },
      { topic: 'search.new-match', show: 'inbox' },
    ],
  },
  // Several carriers, one place to ask where it is.
  sources: {
    shipment: [{ use: 'shipping-provider' }],
    quote: [{ use: 'shipping-provider' }],
  },
};
