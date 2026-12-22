import { attribute } from './catalog-parts';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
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
  section,
} from './page-parts';
import { appLike } from './presets';

/** Furniture that had another home first. */
export const secondSitting: MarketDefinition = {
  description: 'Furniture with a past, picked up close to home.',
  preset: appLike,
  configuration: {
    market: 'second-sitting',
    name: 'Second Sitting',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#a5402a',
      'color-on-primary': '#ffffff',
      'color-background': '#fef9f3',
      'color-surface': '#f7ebdd',
      'color-text': '#33211a',
      'color-text-muted': '#6e554a',
      'color-border': '#e4d2be',
      'color-focus': '#1f5f7a',
      radius: '18px',
      shadow: '0 6px 18px rgb(51 33 26 / 12%)',
      'font-body': '"SF Pro Rounded", "Nunito Sans", system-ui, sans-serif',
      'font-heading': '"SF Pro Rounded", "Nunito Sans", system-ui, sans-serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Look around near you, ask about the scratches, then make an offer. Pick it up, or let somebody bring it.',
      'What are you looking for?': 'A table, a lamp, an armchair',
    },
    modules: [
      ...BROWSING,
      ...SHOPPING,
      ...SELLING,
      ...TALKING,
      ...MEMBERS,
      ...RUNNING,
      'discovery/deals',
      'search/photo-search',
      'search/map-search',
      'search/wanted',
      'listing/location',
      'purchase/offers',
      'purchase/reservations',
      'services/transport',
      'community/stories',
      'community/members',
    ],
    catalog: {
      furniture: {
        label: 'Furniture',
        attributes: [
          attribute('kind', 'Kind', 'single-choice', {
            options: [
              'Seating',
              'Tables',
              'Storage',
              'Beds',
              'Desks',
              'Outdoor',
            ],
            filter: 'list',
            required: true,
          }),
          attribute('condition', 'Condition', 'grade', {
            options: ['Like new', 'Good', 'Marks of use', 'For repair'],
            filter: 'list',
            onCard: true,
            required: true,
          }),
          attribute('dimensions', 'Dimensions', 'dimensions', {
            unit: 'cm',
            onCard: true,
          }),
          attribute('weight', 'Weight', 'measurement', {
            unit: 'kg',
            settings: {
              note: 'Takes two people to carry',
              noteFrom: 25,
              noteTo: 100,
            },
          }),
          attribute('material', 'Material', 'multiple-choice', {
            options: ['Oak', 'Walnut', 'Pine', 'Steel', 'Leather', 'Wool'],
            filter: 'list',
          }),
          attribute('colour', 'Colour', 'colour', { filter: 'list' }),
          attribute('made', 'Made around', 'number', {
            settings: { format: 'year' },
            filter: 'range',
          }),
          attribute('maker', 'Maker', 'person-or-company', {
            settings: { who: 'brand' },
            filter: 'list',
          }),
          attribute('apart', 'Comes apart', 'yes-or-no', {
            filter: 'yes-no',
            group: 'Moving it',
          }),
          attribute('carry', 'People to carry it', 'number', {
            group: 'Moving it',
          }),
          attribute('pickup', 'Pick up in', 'place', {
            group: 'Moving it',
            onCard: true,
          }),
          attribute('pickup-times', 'When to pick it up', 'schedule', {
            group: 'Moving it',
          }),
          attribute('new-price', 'Price when new', 'price'),
          attribute('smoke-free', 'From a smoke-free home', 'yes-or-no', {
            filter: 'yes-no',
          }),
        ],
      },
      lamp: {
        label: 'Lamps and decor',
        attributes: [
          attribute('kind', 'Kind', 'single-choice', {
            options: ['Floor lamps', 'Table lamps', 'Rugs', 'Mirrors'],
            filter: 'list',
            required: true,
          }),
          attribute('condition', 'Condition', 'grade', {
            options: ['Like new', 'Good', 'Marks of use', 'For repair'],
            filter: 'list',
            onCard: true,
          }),
          attribute('height', 'Height', 'measurement', { unit: 'cm' }),
          attribute('colour', 'Colour', 'colour', { filter: 'list' }),
          attribute('energy', 'Energy class', 'grade', {
            settings: { coloured: true },
          }),
          attribute('works', 'Works', 'yes-or-no', {
            filter: 'yes-no',
            onCard: true,
          }),
          attribute('pickup', 'Pick up in', 'place', { onCard: true }),
          attribute('story', 'Its story', 'text', {
            settings: { format: 'long' },
          }),
        ],
      },
    },
    navigation: [
      { label: 'Home', path: '', icon: 'home' },
      { label: 'Search', path: 'search/results', icon: 'search' },
      {
        label: 'Sell',
        path: 'selling/onboarding',
        icon: 'plus',
        module: 'selling/onboarding',
      },
      {
        label: 'Saved',
        path: 'discovery/saved',
        icon: 'heart',
        module: 'discovery/saved',
      },
      {
        label: 'Chat',
        path: 'communication/messages',
        icon: 'message',
        module: 'communication/messages',
      },
    ],
    pages: {
      [LANDING]: greeting(
        {
          title: 'Furniture with a past',
          text: 'Tables, lamps and armchairs from people nearby, ready to be picked up.',
        },
        'community/stories/story-strip',
      ),
      [DETAILS]: {
        template: 'compact',
        slots: {
          main: [
            section('stack', ['listing/details/description']),
            section('stack', ['listing/details/specifications']),
          ],
        },
      },
    },
    notifications: [
      { topic: 'offer.received', show: 'banner' },
      { topic: 'offer.accepted', show: 'banner' },
      { topic: 'question.asked', show: 'toast' },
      { topic: 'search.new-match', show: 'toast' },
    ],
  },
  // Sofas are heavy: somebody else brings them, and tells what that costs.
  sources: {
    shipment: [{ use: 'shipping-provider' }],
    quote: [{ use: 'shipping-provider' }],
  },
};
