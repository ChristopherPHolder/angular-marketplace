import {
  farmImplement,
  tractor,
  tractorAtHome,
} from '@marketplace/server/kinds';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  COMPANY,
  MEMBERS,
  PRODUCT,
  RUNNING,
  SELLING,
} from './module-groups';
import {
  ASK_THE_SELLER,
  DETAILS,
  HOW_IT_WORKS,
  LANDING,
  greeting,
  labelled,
  section,
} from './page-parts';
import { denseMarketplace } from './presets';

/** Farm machinery, in Spanish. New tractors come from what dealers upload. */
export const tierraYMotor: MarketDefinition = {
  description: 'Tractores y maquinaria agrícola, nuevos y de ocasión.',
  preset: denseMarketplace,
  configuration: {
    market: 'tierra-y-motor',
    name: 'Tierra y Motor',
    language: 'es',
    currency: 'EUR',
    theme: {
      'color-primary': '#2d6a1f',
      'color-on-primary': '#ffffff',
      'color-background': '#ffffff',
      'color-surface': '#f3f5ec',
      'color-text': '#1d2418',
      'color-text-muted': '#545f4c',
      'color-border': '#d3d9c6',
      'color-focus': '#8a4b00',
      radius: '4px',
      shadow: '0 2px 8px rgb(29 36 24 / 14%)',
      'font-body': '"Trebuchet MS", "Segoe UI", sans-serif',
      'font-heading': '"Rockwell", "Roboto Slab", Georgia, serif',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Busca por marca, potencia u horas de trabajo. Pregunta al vendedor, ve a verlo y acordad el precio.',
      'What are you looking for?': 'Marca, modelo o apero',
    },
    modules: [
      ...BROWSING,
      ...COMPANY,
      ...PRODUCT,
      ...SELLING,
      ...MEMBERS,
      ...RUNNING,
      'discovery/deals',
      'discovery/trends',
      'search/map-search',
      'search/wanted',
      'listing/history',
      'listing/location',
      'listing/pricing',
      'purchase/offers',
      'communication/messages',
      'purchase/reservations',
    ],
    catalog: {
      tractor,
      'farm-implement': farmImplement,
    },
    things: { tractor: tractorAtHome },
    navigation: [
      { label: 'Inicio', path: '', icon: 'home' },
      { label: 'Maquinaria', path: 'search/results', icon: 'list' },
      {
        label: 'Categorías',
        path: 'discovery/categories',
        icon: 'grid',
        module: 'discovery/categories',
      },
      {
        label: 'Se busca',
        path: 'search/wanted',
        icon: 'flag',
        module: 'search/wanted',
      },
    ],
    pages: {
      [LANDING]: greeting({
        title: 'El tractor que necesita tu campo',
        text: 'Tractores, cosechadoras y aperos, nuevos y de ocasión, de concesionarios y particulares.',
      }),
      [DETAILS]: {
        template: 'sticky-summary',
        slots: {
          summary: [
            section('stack', [
              'listing/details/key-facts',
              'purchase/offers/offer-button',
              'listing/sellers/seller-card',
              ASK_THE_SELLER,
            ]),
          ],
          main: [
            section('tabs', [
              labelled('Descripción', 'listing/details/description'),
              labelled('Ficha técnica', 'listing/details/specifications'),
              labelled('Historial', 'listing/history/service-records'),
            ]),
          ],
        },
      },
    },
    notifications: [
      { topic: 'offer.received', show: 'toast' },
      { topic: 'search.new-match', show: 'toast' },
      { topic: 'question.asked', show: 'inbox' },
      { topic: 'listing.price-dropped', show: 'inbox' },
    ],
  },
  sources: {
    listing: [
      { for: { category: 'tractor' }, use: 'dealer-feed' },
      { use: 'demo' },
    ],
    // The dealers themselves come with what they upload.
    seller: [{ use: 'demo' }, { use: 'dealer-feed' }],
  },
};
