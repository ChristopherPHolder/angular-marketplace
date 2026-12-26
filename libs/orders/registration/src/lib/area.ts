// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const ordersArea: AreaRegistration = {
  path: 'orders',
  isForStaff: false,
  domains: [
    'overview',
    'protection',
    'history',
    'delivery',
    'returns',
    'refunds',
    'claims',
    'cancellations',
    'invoices',
    'handover',
    'warranties',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'orders',
    {
      overview: ['waiting-for-you', 'spending-summary'],
      protection: ['protection-badge'],
      history: ['latest-order', 'buy-again'],
      delivery: ['delivery-estimate', 'pickup-points'],
      returns: ['return-eligibility'],
      refunds: ['refund-status'],
      claims: ['claim-status'],
      cancellations: ['cancel-button'],
      handover: ['handover-status'],
      warranties: ['warranty-status'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'return.start',
      module: 'orders/returns',
      signedIn: true,
      load: () =>
        import('@marketplace/orders/returns/data-access').then(
          (m) => m.returnStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
