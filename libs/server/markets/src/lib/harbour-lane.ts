import {
  car,
  furniture,
  grocery,
  solarPanel,
  tiles,
} from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  PRODUCT,
  RUNNING,
  SELLING,
  SHOPPING,
  TALKING,
} from './module-groups';
import { HOW_IT_WORKS, LANDING, greeting } from './page-parts';
import { denseMarketplace } from './presets';

/** Everything a street needs. Each kind of thing brings what its page shows. */
export const harbourLane: MarketDefinition = {
  description:
    'Cars, tiles, solar panels and dinner: one market for the street.',
  preset: denseMarketplace,
  configuration: {
    market: 'harbour-lane',
    name: 'Harbour Lane',
    language: 'en',
    currency: 'EUR',
    theme: {
      'color-primary': '#0f5f57',
      'color-on-primary': '#ffffff',
      'color-background': '#fbfcfb',
      'color-surface': '#eaf1ee',
      'color-text': '#17251f',
      'color-text-muted': '#51625b',
      'color-border': '#cbd8d2',
      'color-focus': '#b0461c',
      radius: '10px',
      shadow: '0 2px 10px rgb(23 37 31 / 12%)',
      'font-body': '"Avenir Next", system-ui, sans-serif',
      'font-heading': '"Avenir Next", system-ui, sans-serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Find it, count what it costs you, and agree on a day. Large things are brought, small ones you pick up at the harbour.',
      'What are you looking for?': 'A car, a box of tiles, a table',
    },
    modules: [
      ...BROWSING,
      ...COMPANY,
      ...PRODUCT,
      ...SHOPPING,
      ...SELLING,
      ...TALKING,
      ...MEMBERS,
      ...RUNNING,
      'discovery/deals',
      'discovery/trends',
      'search/map-search',
      'listing/location',
      'purchase/offers',
    ],
    catalog: {
      car,
      tiles,
      'solar-panel': solarPanel,
      furniture,
      grocery,
    },
    navigation: [
      { label: 'The lane', path: '', icon: 'home' },
      { label: 'Everything', path: 'search/results', icon: 'list' },
      {
        label: 'Categories',
        path: 'discovery/categories',
        icon: 'grid',
        module: 'discovery/categories',
      },
      {
        label: 'Sell',
        path: 'selling/onboarding',
        icon: 'plus',
        module: 'selling/onboarding',
      },
    ],
    pages: {
      [LANDING]: greeting({
        title: 'Everything the street needs',
        text: 'Cars, tiles, solar panels, tables and dinner, from people along the harbour.',
      }),
    },
    notifications: [
      { topic: 'offer.received', show: 'banner' },
      { topic: 'order.shipped', show: 'toast' },
      { topic: 'search.new-match', show: 'inbox' },
    ],
  },
};
