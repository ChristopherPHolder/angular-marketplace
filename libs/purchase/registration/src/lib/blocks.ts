// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'purchase/bag',
      label: 'Bag',
      area: 'purchase',
      about: 'What somebody is about to buy.',
    },
    {
      name: 'purchase/offers',
      label: 'Offers',
      area: 'purchase',
      about: 'Agreeing on a price.',
    },
    {
      name: 'purchase/auctions',
      label: 'Auctions',
      area: 'purchase',
      about: 'Bidding until the time is up.',
    },
    {
      name: 'purchase/checkout',
      label: 'Checkout',
      area: 'purchase',
      about: 'From a full bag to a paid order.',
      uses: ['purchase/payments', 'purchase/taxes'],
    },
    {
      name: 'purchase/payments',
      label: 'Payments',
      area: 'purchase',
      about: 'How somebody pays.',
    },
    {
      name: 'purchase/vouchers',
      label: 'Vouchers',
      area: 'purchase',
      about: 'Codes that make something cheaper.',
    },
    {
      name: 'purchase/gift-cards',
      label: 'Gift cards',
      area: 'purchase',
      about: 'Money to give away.',
      uses: ['purchase/payments'],
    },
    {
      name: 'purchase/reservations',
      label: 'Reservations',
      area: 'purchase',
      about: 'Holding something for a while.',
      uses: ['purchase/payments'],
    },
    {
      name: 'purchase/subscriptions',
      label: 'Subscriptions',
      area: 'purchase',
      about: 'What comes again by itself.',
      uses: ['purchase/payments'],
    },
    {
      name: 'purchase/escrow',
      label: 'Escrow',
      area: 'purchase',
      about: 'Money that waits until both sides are happy.',
      uses: ['purchase/payments'],
    },
    {
      name: 'purchase/contracts',
      label: 'Contracts',
      area: 'purchase',
      about: 'What both sides put in writing.',
    },
  ],
  pages: [
    {
      name: 'purchase/bag/bag',
      label: 'Bag',
      module: 'purchase/bag',
      path: 'purchase/bag',
      kind: 'landing',
    },
    {
      name: 'purchase/offers/make-an-offer',
      label: 'Make an offer',
      module: 'purchase/offers',
      path: 'purchase/offers',
      kind: 'checkout',
    },
    {
      name: 'purchase/offers/offer',
      label: 'Offer',
      module: 'purchase/offers',
      path: 'purchase/offers/offer',
      about: 'offers',
      kind: 'details',
    },
    {
      name: 'purchase/offers/my-offers',
      label: 'My offers',
      module: 'purchase/offers',
      path: 'purchase/offers/my-offers',
      kind: 'results',
    },
    {
      name: 'purchase/auctions/auction',
      label: 'Auction',
      module: 'purchase/auctions',
      path: 'purchase/auctions',
      about: 'bids',
      kind: 'details',
    },
    {
      name: 'purchase/auctions/my-bids',
      label: 'My bids',
      module: 'purchase/auctions',
      path: 'purchase/auctions/my-bids',
      kind: 'landing',
    },
    {
      name: 'purchase/checkout/checkout',
      label: 'Checkout',
      module: 'purchase/checkout',
      path: 'purchase/checkout',
      kind: 'checkout',
    },
    {
      name: 'purchase/checkout/pay-an-order',
      label: 'Pay an order',
      module: 'purchase/checkout',
      path: 'purchase/checkout/pay-an-order',
      kind: 'checkout',
    },
    {
      name: 'purchase/checkout/guest-order',
      label: 'Guest order',
      module: 'purchase/checkout',
      path: 'purchase/checkout/guest-order',
      kind: 'checkout',
    },
    {
      name: 'purchase/checkout/confirmation',
      label: 'Confirmation',
      module: 'purchase/checkout',
      path: 'purchase/checkout/confirmation',
      about: 'orders',
      kind: 'checkout',
    },
    {
      name: 'purchase/payments/payment-methods',
      label: 'Payment methods',
      module: 'purchase/payments',
      path: 'purchase/payments',
      kind: 'results',
    },
    {
      name: 'purchase/payments/add-a-payment-method',
      label: 'Add a payment method',
      module: 'purchase/payments',
      path: 'purchase/payments/add-a-payment-method',
      kind: 'checkout',
    },
    {
      name: 'purchase/vouchers/vouchers',
      label: 'Vouchers',
      module: 'purchase/vouchers',
      path: 'purchase/vouchers',
      kind: 'results',
    },
    {
      name: 'purchase/gift-cards/buy-a-gift-card',
      label: 'Buy a gift card',
      module: 'purchase/gift-cards',
      path: 'purchase/gift-cards',
      kind: 'checkout',
    },
    {
      name: 'purchase/gift-cards/redeem-a-gift-card',
      label: 'Redeem a gift card',
      module: 'purchase/gift-cards',
      path: 'purchase/gift-cards/redeem-a-gift-card',
      kind: 'checkout',
    },
    {
      name: 'purchase/reservations/reserve',
      label: 'Reserve',
      module: 'purchase/reservations',
      path: 'purchase/reservations',
      kind: 'checkout',
    },
    {
      name: 'purchase/reservations/my-reservations',
      label: 'My reservations',
      module: 'purchase/reservations',
      path: 'purchase/reservations/my-reservations',
      kind: 'results',
    },
    {
      name: 'purchase/subscriptions/subscriptions',
      label: 'Subscriptions',
      module: 'purchase/subscriptions',
      path: 'purchase/subscriptions',
      kind: 'results',
    },
    {
      name: 'purchase/subscriptions/subscription',
      label: 'Subscription',
      module: 'purchase/subscriptions',
      path: 'purchase/subscriptions/subscription',
      about: 'orders',
      kind: 'details',
    },
    {
      name: 'purchase/escrow/escrow-status',
      label: 'Escrow status',
      module: 'purchase/escrow',
      path: 'purchase/escrow',
      kind: 'results',
    },
    {
      name: 'purchase/contracts/sales-contract',
      label: 'Sales contract',
      module: 'purchase/contracts',
      path: 'purchase/contracts',
      about: 'orders',
      kind: 'details',
    },
  ],
  widgets: [
    {
      name: 'purchase/bag/buy-box',
      label: 'Buy box',
      module: 'purchase/bag',
      designs: ['stacked', 'sticky-bar', 'plain'],
      onPage: { shares: ['CHOSEN_QUANTITY'], reads: ['CHOSEN_VARIANT'] },
    },
    {
      name: 'purchase/bag/bag-summary',
      label: 'Bag summary',
      module: 'purchase/bag',
      designs: ['drawer', 'panel'],
    },
    {
      name: 'purchase/bag/bag-button',
      label: 'Bag button',
      module: 'purchase/bag',
    },
    {
      name: 'purchase/bag/saved-for-later',
      label: 'Saved for later',
      module: 'purchase/bag',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'purchase/offers/offer-button',
      label: 'Offer button',
      module: 'purchase/offers',
    },
    {
      name: 'purchase/offers/offer-status',
      label: 'Offer status',
      module: 'purchase/offers',
    },
    {
      name: 'purchase/auctions/bid-box',
      label: 'Bid box',
      module: 'purchase/auctions',
      designs: ['simple', 'live', 'sealed'],
    },
    {
      name: 'purchase/auctions/countdown',
      label: 'Countdown',
      module: 'purchase/auctions',
    },
    {
      name: 'purchase/auctions/bid-history',
      label: 'Bid history',
      module: 'purchase/auctions',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'purchase/checkout/order-summary',
      label: 'Order summary',
      module: 'purchase/checkout',
    },
    {
      name: 'purchase/checkout/express-checkout',
      label: 'Express checkout',
      module: 'purchase/checkout',
      onPage: { reads: ['CHOSEN_QUANTITY', 'CHOSEN_VARIANT'] },
    },
    {
      name: 'purchase/payments/deposit',
      label: 'Deposit',
      module: 'purchase/payments',
    },
    {
      name: 'purchase/payments/installment-picker',
      label: 'Installment picker',
      module: 'purchase/payments',
      designs: ['columns', 'table'],
    },
    {
      name: 'purchase/vouchers/voucher-field',
      label: 'Voucher field',
      module: 'purchase/vouchers',
    },
    {
      name: 'purchase/vouchers/voucher-banner',
      label: 'Voucher banner',
      module: 'purchase/vouchers',
      like: 'blocks/notices/notice',
    },
    {
      name: 'purchase/gift-cards/gift-card-balance',
      label: 'Gift card balance',
      module: 'purchase/gift-cards',
    },
    {
      name: 'purchase/reservations/reserve-button',
      label: 'Reserve button',
      module: 'purchase/reservations',
    },
    {
      name: 'purchase/subscriptions/subscribe-and-save',
      label: 'Subscribe and save',
      module: 'purchase/subscriptions',
      designs: ['columns', 'table'],
    },
    {
      name: 'purchase/escrow/escrow-explainer',
      label: 'Escrow explainer',
      module: 'purchase/escrow',
      like: 'blocks/text/steps',
    },
    {
      name: 'purchase/contracts/contract-status',
      label: 'Contract status',
      module: 'purchase/contracts',
    },
    {
      name: 'purchase/taxes/tax-estimate',
      label: 'Tax estimate',
      module: 'purchase/taxes',
    },
    {
      name: 'purchase/taxes/import-duties',
      label: 'Import duties',
      module: 'purchase/taxes',
    },
  ],
  widgetSettings: {
    'purchase/bag/buy-box': () =>
      import('@marketplace/purchase/bag/widget-buy-box').then(
        (m) => m.buyBoxSettings,
      ),
    'purchase/bag/bag-summary': () =>
      import('@marketplace/purchase/bag/widget-bag-summary').then(
        (m) => m.bagSummarySettings,
      ),
    'purchase/bag/bag-button': () =>
      import('@marketplace/purchase/bag/widget-bag-button').then(
        (m) => m.bagButtonSettings,
      ),
    'purchase/bag/saved-for-later': () =>
      import('@marketplace/purchase/bag/widget-saved-for-later').then(
        (m) => m.savedForLaterSettings,
      ),
    'purchase/offers/offer-button': () =>
      import('@marketplace/purchase/offers/widget-offer-button').then(
        (m) => m.offerButtonSettings,
      ),
    'purchase/offers/offer-status': () =>
      import('@marketplace/purchase/offers/widget-offer-status').then(
        (m) => m.offerStatusSettings,
      ),
    'purchase/auctions/bid-box': () =>
      import('@marketplace/purchase/auctions/widget-bid-box').then(
        (m) => m.bidBoxSettings,
      ),
    'purchase/auctions/countdown': () =>
      import('@marketplace/purchase/auctions/widget-countdown').then(
        (m) => m.countdownSettings,
      ),
    'purchase/auctions/bid-history': () =>
      import('@marketplace/purchase/auctions/widget-bid-history').then(
        (m) => m.bidHistorySettings,
      ),
    'purchase/checkout/order-summary': () =>
      import('@marketplace/purchase/checkout/widget-order-summary').then(
        (m) => m.orderSummarySettings,
      ),
    'purchase/checkout/express-checkout': () =>
      import('@marketplace/purchase/checkout/widget-express-checkout').then(
        (m) => m.expressCheckoutSettings,
      ),
    'purchase/payments/deposit': () =>
      import('@marketplace/purchase/payments/widget-deposit').then(
        (m) => m.depositSettings,
      ),
    'purchase/payments/installment-picker': () =>
      import('@marketplace/purchase/payments/widget-installment-picker').then(
        (m) => m.installmentPickerSettings,
      ),
    'purchase/vouchers/voucher-field': () =>
      import('@marketplace/purchase/vouchers/widget-voucher-field').then(
        (m) => m.voucherFieldSettings,
      ),
    'purchase/gift-cards/gift-card-balance': () =>
      import('@marketplace/purchase/gift-cards/widget-gift-card-balance').then(
        (m) => m.giftCardBalanceSettings,
      ),
    'purchase/reservations/reserve-button': () =>
      import('@marketplace/purchase/reservations/widget-reserve-button').then(
        (m) => m.reserveButtonSettings,
      ),
    'purchase/subscriptions/subscribe-and-save': () =>
      import(
        '@marketplace/purchase/subscriptions/widget-subscribe-and-save'
      ).then((m) => m.subscribeAndSaveSettings),
    'purchase/contracts/contract-status': () =>
      import('@marketplace/purchase/contracts/widget-contract-status').then(
        (m) => m.contractStatusSettings,
      ),
    'purchase/taxes/tax-estimate': () =>
      import('@marketplace/purchase/taxes/widget-tax-estimate').then(
        (m) => m.taxEstimateSettings,
      ),
    'purchase/taxes/import-duties': () =>
      import('@marketplace/purchase/taxes/widget-import-duties').then(
        (m) => m.importDutiesSettings,
      ),
  },
};
