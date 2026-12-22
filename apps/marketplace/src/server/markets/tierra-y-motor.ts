import { attribute } from './catalog-parts';
import { MarketDefinition } from './market-definition';
import { BROWSING, MEMBERS, RUNNING, SELLING, TALKING } from './module-groups';
import {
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
      ...SELLING,
      ...TALKING,
      ...MEMBERS,
      ...RUNNING,
      'advertising/*',
      'discovery/deals',
      'discovery/trends',
      'search/map-search',
      'search/wanted',
      'listing/history',
      'listing/location',
      'listing/pricing',
      'purchase/offers',
      'purchase/reservations',
      'services/finance',
      'services/inspections',
      'services/transport',
      'account/organizations',
    ],
    catalog: {
      tractor: {
        label: 'Tractores',
        attributes: [
          attribute('brand', 'Marca', 'person-or-company', {
            settings: { who: 'brand' },
            filter: 'list',
            onCard: true,
          }),
          attribute('year', 'Año', 'number', {
            settings: { format: 'year' },
            filter: 'range',
            onCard: true,
            required: true,
          }),
          attribute('operating-hours', 'Horas de trabajo', 'measurement', {
            unit: 'h',
            filter: 'range',
            onCard: true,
            required: true,
          }),
          attribute('power', 'Potencia', 'measurement', {
            unit: 'hp',
            filter: 'range',
            onCard: true,
          }),
          attribute('drive', 'Tracción', 'single-choice', {
            options: ['Dos ruedas', 'Cuatro ruedas', 'Orugas'],
            filter: 'list',
          }),
          attribute('gearbox', 'Cambio', 'single-choice', {
            options: ['Manual', 'Automático', 'Continuo'],
            filter: 'list',
          }),
          attribute('fuel-tank', 'Depósito', 'measurement', { unit: 'l' }),
          attribute('weight', 'Peso', 'measurement', { unit: 'kg' }),
          attribute('dimensions', 'Medidas', 'dimensions', { unit: 'cm' }),
          attribute('tyres', 'Estado de los neumáticos', 'number', {
            settings: { format: 'percent' },
            group: 'Estado',
          }),
          attribute('condition', 'Estado general', 'grade', {
            options: ['Nuevo', 'Muy bueno', 'Bueno', 'Para reparar'],
            filter: 'list',
            group: 'Estado',
          }),
          attribute('last-service', 'Última revisión', 'date', {
            group: 'Estado',
          }),
          attribute('serial', 'Número de serie', 'text', {
            settings: { format: 'code' },
            group: 'Papeles',
          }),
          attribute('certificates', 'Certificados', 'certificate', {
            group: 'Papeles',
            options: ['Inspección técnica', 'Homologación'],
          }),
          attribute('dealer', 'Concesionario', 'person-or-company', {
            settings: { who: 'company' },
            group: 'Venta',
          }),
          attribute('phone', 'Teléfono', 'phone-number', { group: 'Venta' }),
        ],
      },
      'farm-implement': {
        label: 'Aperos',
        attributes: [
          attribute('kind', 'Tipo', 'single-choice', {
            options: ['Arados', 'Sembradoras', 'Remolques', 'Empacadoras'],
            filter: 'list',
            onCard: true,
            required: true,
          }),
          attribute('working-width', 'Anchura de trabajo', 'measurement', {
            unit: 'm',
            filter: 'range',
            onCard: true,
          }),
          attribute('needs-power', 'Potencia necesaria', 'measurement', {
            unit: 'hp',
            filter: 'range',
          }),
          attribute('hitch', 'Enganche', 'single-choice', {
            options: ['Tres puntos', 'Arrastrado', 'Frontal'],
            filter: 'list',
          }),
          attribute('year', 'Año', 'number', {
            settings: { format: 'year' },
            filter: 'range',
          }),
          attribute('weight', 'Peso', 'measurement', { unit: 'kg' }),
          attribute('condition', 'Estado general', 'grade', {
            options: ['Nuevo', 'Muy bueno', 'Bueno', 'Para reparar'],
            filter: 'list',
            onCard: true,
          }),
          attribute('pickup', 'Recogida en', 'place'),
          attribute('manual', 'Manual de uso', 'file', { group: 'Papeles' }),
          attribute('model', 'Modelo en 3D', 'file', {
            settings: { models: true },
            group: 'Papeles',
          }),
        ],
      },
    },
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
      {
        label: 'Transporte',
        path: 'services/transport',
        icon: 'truck',
        module: 'services/transport',
      },
      {
        label: 'Financiación',
        path: 'services/finance',
        icon: 'wallet',
        module: 'services/finance',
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
