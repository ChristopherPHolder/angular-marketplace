// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const procurementArea: AreaRegistration = {
  path: 'procurement',
  isForStaff: false,
  domains: [
    'home',
    'guided-buying',
    'punchout',
    'hosted-catalogs',
    'purchase-lists',
    'blanket-orders',
    'goods-receipt',
    'invoice-matching',
    'purchase-cards',
    'delivery-points',
    'buyer-intake',
    'savings',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'procurement',
    {
      home: ['waiting-for-me', 'my-open-purchases', 'buying-shortcuts'],
      'guided-buying': [
        'preferred-choice',
        'off-contract-warning',
        'guide-finder',
      ],
      punchout: ['failed-transfers', 'connected-buyers', 'last-session'],
      'hosted-catalogs': ['catalogs-to-renew', 'price-changes', 'upload-state'],
      'purchase-lists': ['my-usual-items', 'list-total', 'unavailable-entries'],
      'blanket-orders': ['quantity-left', 'next-call-off', 'expiring-blankets'],
      'goods-receipt': [
        'arriving-today',
        'unconfirmed-receipts',
        'damaged-goods',
      ],
      'invoice-matching': [
        'mismatch-count',
        'discount-deadlines',
        'blocked-value',
      ],
      'purchase-cards': [
        'card-balance',
        'missing-receipts',
        'declined-payments',
      ],
      'delivery-points': [
        'my-delivery-point',
        'gate-instructions',
        'next-arrivals',
      ],
      'buyer-intake': ['request-status', 'stuck-requests', 'request-types'],
      savings: ['savings-this-year', 'target-gap', 'top-categories'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
