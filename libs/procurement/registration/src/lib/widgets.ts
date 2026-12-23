// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/waiting-for-me': () =>
    import('@marketplace/procurement/home/widget-waiting-for-me').then(
      (m) => m.WaitingForMeWidget,
    ),
  'home/my-open-purchases': () =>
    import('@marketplace/procurement/home/widget-my-open-purchases').then(
      (m) => m.MyOpenPurchasesWidget,
    ),
  'home/buying-shortcuts': () =>
    import('@marketplace/procurement/home/widget-buying-shortcuts').then(
      (m) => m.BuyingShortcutsWidget,
    ),
  'guided-buying/preferred-choice': () =>
    import(
      '@marketplace/procurement/guided-buying/widget-preferred-choice'
    ).then((m) => m.PreferredChoiceWidget),
  'guided-buying/off-contract-warning': () =>
    import(
      '@marketplace/procurement/guided-buying/widget-off-contract-warning'
    ).then((m) => m.OffContractWarningWidget),
  'guided-buying/guide-finder': () =>
    import('@marketplace/procurement/guided-buying/widget-guide-finder').then(
      (m) => m.GuideFinderWidget,
    ),
  'punchout/failed-transfers': () =>
    import('@marketplace/procurement/punchout/widget-failed-transfers').then(
      (m) => m.FailedTransfersWidget,
    ),
  'punchout/connected-buyers': () =>
    import('@marketplace/procurement/punchout/widget-connected-buyers').then(
      (m) => m.ConnectedBuyersWidget,
    ),
  'punchout/last-session': () =>
    import('@marketplace/procurement/punchout/widget-last-session').then(
      (m) => m.LastSessionWidget,
    ),
  'hosted-catalogs/catalogs-to-renew': () =>
    import(
      '@marketplace/procurement/hosted-catalogs/widget-catalogs-to-renew'
    ).then((m) => m.CatalogsToRenewWidget),
  'hosted-catalogs/price-changes': () =>
    import(
      '@marketplace/procurement/hosted-catalogs/widget-price-changes'
    ).then((m) => m.PriceChangesWidget),
  'hosted-catalogs/upload-state': () =>
    import('@marketplace/procurement/hosted-catalogs/widget-upload-state').then(
      (m) => m.UploadStateWidget,
    ),
  'purchase-lists/my-usual-items': () =>
    import(
      '@marketplace/procurement/purchase-lists/widget-my-usual-items'
    ).then((m) => m.MyUsualItemsWidget),
  'purchase-lists/list-total': () =>
    import('@marketplace/procurement/purchase-lists/widget-list-total').then(
      (m) => m.ListTotalWidget,
    ),
  'purchase-lists/unavailable-entries': () =>
    import(
      '@marketplace/procurement/purchase-lists/widget-unavailable-entries'
    ).then((m) => m.UnavailableEntriesWidget),
  'blanket-orders/quantity-left': () =>
    import('@marketplace/procurement/blanket-orders/widget-quantity-left').then(
      (m) => m.QuantityLeftWidget,
    ),
  'blanket-orders/next-call-off': () =>
    import('@marketplace/procurement/blanket-orders/widget-next-call-off').then(
      (m) => m.NextCallOffWidget,
    ),
  'blanket-orders/expiring-blankets': () =>
    import(
      '@marketplace/procurement/blanket-orders/widget-expiring-blankets'
    ).then((m) => m.ExpiringBlanketsWidget),
  'goods-receipt/arriving-today': () =>
    import('@marketplace/procurement/goods-receipt/widget-arriving-today').then(
      (m) => m.ArrivingTodayWidget,
    ),
  'goods-receipt/unconfirmed-receipts': () =>
    import(
      '@marketplace/procurement/goods-receipt/widget-unconfirmed-receipts'
    ).then((m) => m.UnconfirmedReceiptsWidget),
  'goods-receipt/damaged-goods': () =>
    import('@marketplace/procurement/goods-receipt/widget-damaged-goods').then(
      (m) => m.DamagedGoodsWidget,
    ),
  'invoice-matching/mismatch-count': () =>
    import(
      '@marketplace/procurement/invoice-matching/widget-mismatch-count'
    ).then((m) => m.MismatchCountWidget),
  'invoice-matching/discount-deadlines': () =>
    import(
      '@marketplace/procurement/invoice-matching/widget-discount-deadlines'
    ).then((m) => m.DiscountDeadlinesWidget),
  'invoice-matching/blocked-value': () =>
    import(
      '@marketplace/procurement/invoice-matching/widget-blocked-value'
    ).then((m) => m.BlockedValueWidget),
  'purchase-cards/card-balance': () =>
    import('@marketplace/procurement/purchase-cards/widget-card-balance').then(
      (m) => m.CardBalanceWidget,
    ),
  'purchase-cards/missing-receipts': () =>
    import(
      '@marketplace/procurement/purchase-cards/widget-missing-receipts'
    ).then((m) => m.MissingReceiptsWidget),
  'purchase-cards/declined-payments': () =>
    import(
      '@marketplace/procurement/purchase-cards/widget-declined-payments'
    ).then((m) => m.DeclinedPaymentsWidget),
  'delivery-points/my-delivery-point': () =>
    import(
      '@marketplace/procurement/delivery-points/widget-my-delivery-point'
    ).then((m) => m.MyDeliveryPointWidget),
  'delivery-points/gate-instructions': () =>
    import(
      '@marketplace/procurement/delivery-points/widget-gate-instructions'
    ).then((m) => m.GateInstructionsWidget),
  'delivery-points/next-arrivals': () =>
    import(
      '@marketplace/procurement/delivery-points/widget-next-arrivals'
    ).then((m) => m.NextArrivalsWidget),
  'buyer-intake/request-status': () =>
    import('@marketplace/procurement/buyer-intake/widget-request-status').then(
      (m) => m.RequestStatusWidget,
    ),
  'buyer-intake/stuck-requests': () =>
    import('@marketplace/procurement/buyer-intake/widget-stuck-requests').then(
      (m) => m.StuckRequestsWidget,
    ),
  'buyer-intake/request-types': () =>
    import('@marketplace/procurement/buyer-intake/widget-request-types').then(
      (m) => m.RequestTypesWidget,
    ),
  'savings/savings-this-year': () =>
    import('@marketplace/procurement/savings/widget-savings-this-year').then(
      (m) => m.SavingsThisYearWidget,
    ),
  'savings/target-gap': () =>
    import('@marketplace/procurement/savings/widget-target-gap').then(
      (m) => m.TargetGapWidget,
    ),
  'savings/top-categories': () =>
    import('@marketplace/procurement/savings/widget-top-categories').then(
      (m) => m.TopCategoriesWidget,
    ),
};
