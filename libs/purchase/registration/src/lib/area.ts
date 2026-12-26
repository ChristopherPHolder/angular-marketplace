// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const purchaseArea: AreaRegistration = {
  path: 'purchase',
  isForStaff: false,
  domains: [
    'bag',
    'offers',
    'auctions',
    'checkout',
    'payments',
    'vouchers',
    'gift-cards',
    'reservations',
    'subscriptions',
    'escrow',
    'contracts',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'purchase',
    {
      bag: ['buy-box', 'bag-summary', 'bag-button', 'saved-for-later'],
      offers: ['offer-button', 'offer-status'],
      auctions: ['bid-box', 'countdown', 'bid-history'],
      checkout: ['order-summary', 'express-checkout'],
      payments: ['deposit', 'installment-picker'],
      vouchers: ['voucher-field', 'voucher-banner'],
      'gift-cards': ['gift-card-balance'],
      reservations: ['reserve-button'],
      subscriptions: ['subscribe-and-save'],
      escrow: ['escrow-explainer'],
      contracts: ['contract-status'],
      taxes: ['tax-estimate', 'import-duties'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'bag.add',
      module: 'purchase/bag',
      load: () =>
        import('@marketplace/purchase/bag/data-access').then((m) => m.bagAdd),
    },
    {
      name: 'offer.start',
      module: 'purchase/offers',
      signedIn: true,
      load: () =>
        import('@marketplace/purchase/offers/data-access').then(
          (m) => m.offerStart,
        ),
    },
    {
      name: 'checkout.start',
      module: 'purchase/checkout',
      load: () =>
        import('@marketplace/purchase/checkout/data-access').then(
          (m) => m.checkoutStart,
        ),
    },
    {
      name: 'guest-order.open',
      module: 'purchase/checkout',
      load: () =>
        import('@marketplace/purchase/checkout/data-access').then(
          (m) => m.guestOrderOpen,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
