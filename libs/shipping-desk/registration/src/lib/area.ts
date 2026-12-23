// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const shippingDeskArea: AreaRegistration = {
  path: 'shipping-desk',
  isForStaff: true,
  domains: [
    'home',
    'carriers',
    'rate-cards',
    'checkout-options',
    'zones',
    'packaging',
    'tracking',
    'carrier-claims',
    'freight',
    'freight-audit',
    'pickups',
    'customs-papers',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'shipping-desk',
    {
      home: ['in-transit', 'delivery-problems', 'labels-to-print'],
      carriers: ['best-carrier', 'contract-end', 'service-outages'],
      'rate-cards': ['cheapest-lane', 'rate-increase', 'surcharges'],
      'checkout-options': [
        'chosen-option',
        'promise-hit-rate',
        'free-shipping-gap',
      ],
      zones: ['uncovered-regions', 'zone-demand', 'island-surcharges'],
      packaging: ['void-space', 'box-stock', 'dimension-gaps'],
      tracking: ['stuck-parcels', 'message-opens', 'exception-feed'],
      'carrier-claims': ['claim-deadline', 'recovered-money', 'open-claims'],
      freight: ['awaiting-quotes', 'next-loading', 'lane-cost'],
      'freight-audit': [
        'overcharges-found',
        'credits-pending',
        'audit-coverage',
      ],
      pickups: ['next-pickup', 'parcels-staged', 'missed-today'],
      'customs-papers': ['held-at-border', 'missing-codes', 'duty-estimate'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
