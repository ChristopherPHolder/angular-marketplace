// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/top-destinations': () =>
    import('@marketplace/cross-border/home/widget-top-destinations').then(
      (m) => m.TopDestinationsWidget,
    ),
  'home/readiness': () =>
    import('@marketplace/cross-border/home/widget-readiness').then(
      (m) => m.ReadinessWidget,
    ),
  'home/new-restrictions': () =>
    import('@marketplace/cross-border/home/widget-new-restrictions').then(
      (m) => m.NewRestrictionsWidget,
    ),
  'duties/duty-share': () =>
    import('@marketplace/cross-border/duties/widget-duty-share').then(
      (m) => m.DutyShareWidget,
    ),
  'duties/changed-rates': () =>
    import('@marketplace/cross-border/duties/widget-changed-rates').then(
      (m) => m.ChangedRatesWidget,
    ),
  'duties/unclassified-goods': () =>
    import('@marketplace/cross-border/duties/widget-unclassified-goods').then(
      (m) => m.UnclassifiedGoodsWidget,
    ),
  'commodity-codes/to-classify': () =>
    import('@marketplace/cross-border/commodity-codes/widget-to-classify').then(
      (m) => m.ToClassifyWidget,
    ),
  'commodity-codes/confidence': () =>
    import('@marketplace/cross-border/commodity-codes/widget-confidence').then(
      (m) => m.ConfidenceWidget,
    ),
  'commodity-codes/code-changes': () =>
    import(
      '@marketplace/cross-border/commodity-codes/widget-code-changes'
    ).then((m) => m.CodeChangesWidget),
  'restrictions/blocked-orders': () =>
    import('@marketplace/cross-border/restrictions/widget-blocked-orders').then(
      (m) => m.BlockedOrdersWidget,
    ),
  'restrictions/new-bans': () =>
    import('@marketplace/cross-border/restrictions/widget-new-bans').then(
      (m) => m.NewBansWidget,
    ),
  'restrictions/affected-listings': () =>
    import(
      '@marketplace/cross-border/restrictions/widget-affected-listings'
    ).then((m) => m.AffectedListingsWidget),
  'import-taxes/next-filing': () =>
    import('@marketplace/cross-border/import-taxes/widget-next-filing').then(
      (m) => m.NextFilingWidget,
    ),
  'import-taxes/thresholds-near': () =>
    import(
      '@marketplace/cross-border/import-taxes/widget-thresholds-near'
    ).then((m) => m.ThresholdsNearWidget),
  'import-taxes/unpaid-tax': () =>
    import('@marketplace/cross-border/import-taxes/widget-unpaid-tax').then(
      (m) => m.UnpaidTaxWidget,
    ),
  'translations/missing-languages': () =>
    import(
      '@marketplace/cross-border/translations/widget-missing-languages'
    ).then((m) => m.MissingLanguagesWidget),
  'translations/review-queue': () =>
    import('@marketplace/cross-border/translations/widget-review-queue').then(
      (m) => m.ReviewQueueWidget,
    ),
  'translations/word-budget': () =>
    import('@marketplace/cross-border/translations/widget-word-budget').then(
      (m) => m.WordBudgetWidget,
    ),
  'local-payments/preferred-method': () =>
    import(
      '@marketplace/cross-border/local-payments/widget-preferred-method'
    ).then((m) => m.PreferredMethodWidget),
  'local-payments/declines-abroad': () =>
    import(
      '@marketplace/cross-border/local-payments/widget-declines-abroad'
    ).then((m) => m.DeclinesAbroadWidget),
  'local-payments/fee-per-method': () =>
    import(
      '@marketplace/cross-border/local-payments/widget-fee-per-method'
    ).then((m) => m.FeePerMethodWidget),
  'brokers/shipments-with-broker': () =>
    import(
      '@marketplace/cross-border/brokers/widget-shipments-with-broker'
    ).then((m) => m.ShipmentsWithBrokerWidget),
  'brokers/broker-response': () =>
    import('@marketplace/cross-border/brokers/widget-broker-response').then(
      (m) => m.BrokerResponseWidget,
    ),
  'brokers/fee-total': () =>
    import('@marketplace/cross-border/brokers/widget-fee-total').then(
      (m) => m.FeeTotalWidget,
    ),
  'trade-agreements/missing-proofs': () =>
    import(
      '@marketplace/cross-border/trade-agreements/widget-missing-proofs'
    ).then((m) => m.MissingProofsWidget),
  'trade-agreements/saved-duty': () =>
    import('@marketplace/cross-border/trade-agreements/widget-saved-duty').then(
      (m) => m.SavedDutyWidget,
    ),
  'trade-agreements/expiring-proofs': () =>
    import(
      '@marketplace/cross-border/trade-agreements/widget-expiring-proofs'
    ).then((m) => m.ExpiringProofsWidget),
  'sizing-localization/wrong-size-returns': () =>
    import(
      '@marketplace/cross-border/sizing-localization/widget-wrong-size-returns'
    ).then((m) => m.WrongSizeReturnsWidget),
  'sizing-localization/table-gaps': () =>
    import(
      '@marketplace/cross-border/sizing-localization/widget-table-gaps'
    ).then((m) => m.TableGapsWidget),
  'sizing-localization/unit-mismatch': () =>
    import(
      '@marketplace/cross-border/sizing-localization/widget-unit-mismatch'
    ).then((m) => m.UnitMismatchWidget),
  'local-rules/deadlines-ahead': () =>
    import('@marketplace/cross-border/local-rules/widget-deadlines-ahead').then(
      (m) => m.DeadlinesAheadWidget,
    ),
  'local-rules/open-gaps': () =>
    import('@marketplace/cross-border/local-rules/widget-open-gaps').then(
      (m) => m.OpenGapsWidget,
    ),
  'local-rules/rule-owners': () =>
    import('@marketplace/cross-border/local-rules/widget-rule-owners').then(
      (m) => m.RuleOwnersWidget,
    ),
  'exchange-risk/exposure-today': () =>
    import(
      '@marketplace/cross-border/exchange-risk/widget-exposure-today'
    ).then((m) => m.ExposureTodayWidget),
  'exchange-risk/rate-alert': () =>
    import('@marketplace/cross-border/exchange-risk/widget-rate-alert').then(
      (m) => m.RateAlertWidget,
    ),
  'exchange-risk/hedged-share': () =>
    import('@marketplace/cross-border/exchange-risk/widget-hedged-share').then(
      (m) => m.HedgedShareWidget,
    ),
};
