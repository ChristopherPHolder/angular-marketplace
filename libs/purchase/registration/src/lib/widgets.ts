// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'bag/buy-box': () =>
    import('@marketplace/purchase/bag/widget-buy-box').then(
      (m) => m.BuyBoxWidget,
    ),
  'bag/bag-summary': () =>
    import('@marketplace/purchase/bag/widget-bag-summary').then(
      (m) => m.BagSummaryWidget,
    ),
  'bag/bag-button': () =>
    import('@marketplace/purchase/bag/widget-bag-button').then(
      (m) => m.BagButtonWidget,
    ),
  'bag/saved-for-later': () =>
    import('@marketplace/purchase/bag/widget-saved-for-later').then(
      (m) => m.SavedForLaterWidget,
    ),
  'offers/offer-button': () =>
    import('@marketplace/purchase/offers/widget-offer-button').then(
      (m) => m.OfferButtonWidget,
    ),
  'offers/offer-status': () =>
    import('@marketplace/purchase/offers/widget-offer-status').then(
      (m) => m.OfferStatusWidget,
    ),
  'auctions/bid-box': () =>
    import('@marketplace/purchase/auctions/widget-bid-box').then(
      (m) => m.BidBoxWidget,
    ),
  'auctions/countdown': () =>
    import('@marketplace/purchase/auctions/widget-countdown').then(
      (m) => m.CountdownWidget,
    ),
  'auctions/bid-history': () =>
    import('@marketplace/purchase/auctions/widget-bid-history').then(
      (m) => m.BidHistoryWidget,
    ),
  'checkout/order-summary': () =>
    import('@marketplace/purchase/checkout/widget-order-summary').then(
      (m) => m.OrderSummaryWidget,
    ),
  'checkout/express-checkout': () =>
    import('@marketplace/purchase/checkout/widget-express-checkout').then(
      (m) => m.ExpressCheckoutWidget,
    ),
  'payments/deposit': () =>
    import('@marketplace/purchase/payments/widget-deposit').then(
      (m) => m.DepositWidget,
    ),
  'payments/installment-picker': () =>
    import('@marketplace/purchase/payments/widget-installment-picker').then(
      (m) => m.InstallmentPickerWidget,
    ),
  'vouchers/voucher-field': () =>
    import('@marketplace/purchase/vouchers/widget-voucher-field').then(
      (m) => m.VoucherFieldWidget,
    ),
  'vouchers/voucher-banner': () =>
    import('@marketplace/purchase/vouchers/widget-voucher-banner').then(
      (m) => m.VoucherBannerWidget,
    ),
  'gift-cards/gift-card-balance': () =>
    import('@marketplace/purchase/gift-cards/widget-gift-card-balance').then(
      (m) => m.GiftCardBalanceWidget,
    ),
  'reservations/reserve-button': () =>
    import('@marketplace/purchase/reservations/widget-reserve-button').then(
      (m) => m.ReserveButtonWidget,
    ),
  'subscriptions/subscribe-and-save': () =>
    import(
      '@marketplace/purchase/subscriptions/widget-subscribe-and-save'
    ).then((m) => m.SubscribeAndSaveWidget),
  'escrow/escrow-explainer': () =>
    import('@marketplace/purchase/escrow/widget-escrow-explainer').then(
      (m) => m.EscrowExplainerWidget,
    ),
  'contracts/contract-status': () =>
    import('@marketplace/purchase/contracts/widget-contract-status').then(
      (m) => m.ContractStatusWidget,
    ),
  'taxes/tax-estimate': () =>
    import('@marketplace/purchase/taxes/widget-tax-estimate').then(
      (m) => m.TaxEstimateWidget,
    ),
  'taxes/import-duties': () =>
    import('@marketplace/purchase/taxes/widget-import-duties').then(
      (m) => m.ImportDutiesWidget,
    ),
};
