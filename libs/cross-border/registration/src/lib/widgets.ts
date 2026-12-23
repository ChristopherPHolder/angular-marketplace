// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/top-destinations': () =>
    import('@marketplace/cross-border/home/widget-top-destinations').then(
      (m) => m.TopDestinationsWidget,
    ),
  'home/readiness': () =>
    import('@marketplace/cross-border/home/widget-readiness').then(
      (m) => m.ReadinessWidget,
    ),
  'home/new-restrictions': preset('records/explorer/record-list', {
    kind: 'market',
    title: 'New restrictions',
    empty: 'Nothing new',
    as: 'grid',
    sort: 'name',
    filters: [{ name: 'status', value: 'maintenance' }],
    link: 'cross-border/home/country-file',
    whenEmpty: 'say',
  }),
  'duties/duty-share': preset('records/explorer/record-breakdown', {
    kind: 'business-rule',
    title: 'Where duty rules apply',
    empty: 'No rules yet',
    by: 'area',
    partLabel: 'Area',
    valueLabel: 'Rules',
    whenEmpty: 'say',
  }),
  'duties/changed-rates': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Changed rates',
    empty: 'No rate changed',
    as: 'table',
    sort: '-validFrom',
    filters: [{ name: 'status', value: 'live' }],
    link: 'cross-border/duties/duty-rate',
    whenEmpty: 'say',
  }),
  'duties/unclassified-goods': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Unclassified goods',
    empty: 'Everything is classified',
    as: 'rows',
    sort: '-listings',
    filters: [{ name: 'status', value: 'hidden' }],
    link: 'discovery/categories/category',
    whenEmpty: 'say',
  }),
  'commodity-codes/to-classify': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'To classify',
    empty: 'Nothing to classify',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'cross-border/commodity-codes/classification-record',
    whenEmpty: 'say',
  }),
  'commodity-codes/confidence': () =>
    import('@marketplace/cross-border/commodity-codes/widget-confidence').then(
      (m) => m.ConfidenceWidget,
    ),
  'commodity-codes/code-changes': () =>
    import(
      '@marketplace/cross-border/commodity-codes/widget-code-changes'
    ).then((m) => m.CodeChangesWidget),
  'restrictions/blocked-orders': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Blocked categories',
    empty: 'Nothing is blocked',
    as: 'table',
    sort: 'name',
    filters: [{ name: 'status', value: 'hidden' }],
    link: 'discovery/categories/category',
    whenEmpty: 'say',
  }),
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
  'import-taxes/unpaid-tax': preset('records/explorer/record-breakdown', {
    kind: 'ledger-entry',
    title: 'Unpaid tax',
    empty: 'All tax is paid',
    by: 'status',
    sum: 'amount',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'translations/missing-languages': () =>
    import(
      '@marketplace/cross-border/translations/widget-missing-languages'
    ).then((m) => m.MissingLanguagesWidget),
  'translations/review-queue': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Review queue',
    empty: 'Nothing to review',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'waiting' }],
    whenEmpty: 'say',
  }),
  'translations/word-budget': () =>
    import('@marketplace/cross-border/translations/widget-word-budget').then(
      (m) => m.WordBudgetWidget,
    ),
  'local-payments/preferred-method': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'payment',
      title: 'Preferred methods',
      empty: 'No payments yet',
      by: 'method',
      partLabel: 'Method',
      valueLabel: 'Payments',
      whenEmpty: 'say',
    },
  ),
  'local-payments/declines-abroad': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Declined abroad',
    empty: 'Nothing was declined',
    as: 'table',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'failed' }],
    link: 'cross-border/local-payments/local-payment-method',
    whenEmpty: 'say',
  }),
  'local-payments/fee-per-method': preset('records/explorer/record-breakdown', {
    kind: 'payment',
    title: 'Volume per method',
    empty: 'No payments yet',
    by: 'method',
    sum: 'amount',
    partLabel: 'Method',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'brokers/shipments-with-broker': () =>
    import(
      '@marketplace/cross-border/brokers/widget-shipments-with-broker'
    ).then((m) => m.ShipmentsWithBrokerWidget),
  'brokers/broker-response': () =>
    import('@marketplace/cross-border/brokers/widget-broker-response').then(
      (m) => m.BrokerResponseWidget,
    ),
  'brokers/fee-total': preset('records/explorer/record-breakdown', {
    kind: 'contract',
    title: 'Broker fees',
    empty: 'No contracts yet',
    by: 'status',
    sum: 'value',
    partLabel: 'State',
    valueLabel: 'Fees',
    whenEmpty: 'say',
  }),
  'trade-agreements/missing-proofs': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Missing proofs',
    empty: 'No proof is missing',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'cross-border/trade-agreements/origin-declaration',
    whenEmpty: 'say',
  }),
  'trade-agreements/saved-duty': preset('records/explorer/record-breakdown', {
    kind: 'document',
    title: 'Duty saved',
    empty: 'Nothing saved yet',
    by: 'kind',
    sum: 'amount',
    partLabel: 'Proof',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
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
  'sizing-localization/unit-mismatch': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Units that clash',
    empty: 'All units match',
    as: 'rows',
    sort: 'priority',
    filters: [{ name: 'status', value: 'testing' }],
    link: 'cross-border/sizing-localization/size-conversion-table',
    whenEmpty: 'say',
  }),
  'local-rules/deadlines-ahead': () =>
    import('@marketplace/cross-border/local-rules/widget-deadlines-ahead').then(
      (m) => m.DeadlinesAheadWidget,
    ),
  'local-rules/open-gaps': preset('records/explorer/record-list', {
    kind: 'policy',
    title: 'Open gaps',
    empty: 'No gaps are open',
    as: 'rows',
    sort: 'effectiveAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'cross-border/local-rules/local-selling-rule',
    whenEmpty: 'say',
  }),
  'local-rules/rule-owners': preset('records/explorer/record-list', {
    kind: 'market',
    title: 'Markets and their owners',
    empty: 'No markets yet',
    as: 'table',
    sort: 'name',
    filters: [{ name: 'status', value: 'live' }],
    whenEmpty: 'say',
  }),
  'exchange-risk/exposure-today': preset('records/explorer/record-breakdown', {
    kind: 'bank-transaction',
    title: 'Exposure',
    empty: 'No exposure today',
    by: 'method',
    sum: 'amount',
    partLabel: 'Method',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'exchange-risk/rate-alert': () =>
    import('@marketplace/cross-border/exchange-risk/widget-rate-alert').then(
      (m) => m.RateAlertWidget,
    ),
  'exchange-risk/hedged-share': () =>
    import('@marketplace/cross-border/exchange-risk/widget-hedged-share').then(
      (m) => m.HedgedShareWidget,
    ),
};
