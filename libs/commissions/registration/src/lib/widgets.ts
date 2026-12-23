// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/earned-today': () =>
    import('@marketplace/commissions/home/widget-earned-today').then(
      (m) => m.EarnedTodayWidget,
    ),
  'home/effective-rate': () =>
    import('@marketplace/commissions/home/widget-effective-rate').then(
      (m) => m.EffectiveRateWidget,
    ),
  'home/disputes-open': preset('records/explorer/record-list', {
    kind: 'ledger-entry',
    title: 'Disputed bookings',
    empty: 'Nothing is disputed',
    as: 'table',
    sort: '-bookedOn',
    filters: [{ name: 'status', value: 'draft' }],
    whenEmpty: 'say',
  }),
  'schedules/unrated-categories': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Unrated categories',
    empty: 'Every category has a rate',
    as: 'rows',
    sort: '-listings',
    filters: [{ name: 'status', value: 'hidden' }],
    link: 'discovery/categories/category',
    whenEmpty: 'say',
  }),
  'schedules/upcoming-change': () =>
    import('@marketplace/commissions/schedules/widget-upcoming-change').then(
      (m) => m.UpcomingChangeWidget,
    ),
  'schedules/average-rate': () =>
    import('@marketplace/commissions/schedules/widget-average-rate').then(
      (m) => m.AverageRateWidget,
    ),
  'seller-plans/upgrades': () =>
    import('@marketplace/commissions/seller-plans/widget-upgrades').then(
      (m) => m.UpgradesWidget,
    ),
  'seller-plans/downgrade-risk': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'Downgrade risk',
    empty: 'No seller is at risk',
    as: 'grid',
    filters: [{ name: 'status', value: 'away' }],
    link: 'listing/sellers',
    whenEmpty: 'say',
  }),
  'seller-plans/plan-revenue': preset('records/explorer/record-breakdown', {
    kind: 'plan',
    title: 'Revenue by plan',
    empty: 'There are no plans',
    by: 'period',
    sum: 'price',
    partLabel: 'Billed by',
    valueLabel: 'Price',
    whenEmpty: 'say',
  }),
  'listing-fees/fees-today': preset('records/explorer/record-breakdown', {
    kind: 'invoice',
    title: 'Fees by state',
    empty: 'No fees were billed',
    by: 'status',
    sum: 'total',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'listing-fees/free-allowance': () =>
    import('@marketplace/commissions/listing-fees/widget-free-allowance').then(
      (m) => m.FreeAllowanceWidget,
    ),
  'listing-fees/unpaid-fees': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Unpaid fees',
    empty: 'Every fee is paid',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'overdue' }],
    link: 'commissions/listing-fees/listing-fee',
    whenEmpty: 'say',
  }),
  'incentive-offers/cost-this-month': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'promotion',
      title: 'Cost by offer type',
      empty: 'No offer is running',
      by: 'kind',
      sum: 'amount',
      partLabel: 'Type',
      valueLabel: 'Given',
      whenEmpty: 'say',
    },
  ),
  'incentive-offers/expiring-waivers': preset('records/explorer/record-list', {
    kind: 'promotion',
    title: 'Expiring waivers',
    empty: 'No waiver ends soon',
    as: 'table',
    sort: 'endsAt',
    filters: [{ name: 'status', value: 'active' }],
    link: 'commissions/incentive-offers/fee-waiver',
    whenEmpty: 'say',
  }),
  'incentive-offers/activation': () =>
    import('@marketplace/commissions/incentive-offers/widget-activation').then(
      (m) => m.ActivationWidget,
    ),
  'seller-invoices/cycle-status': () =>
    import('@marketplace/commissions/seller-invoices/widget-cycle-status').then(
      (m) => m.CycleStatusWidget,
    ),
  'seller-invoices/unpaid-invoices': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Unpaid invoices',
    empty: 'Every invoice is paid',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'commissions/seller-invoices/seller-invoice',
    whenEmpty: 'say',
  }),
  'seller-invoices/disputed-lines': () =>
    import(
      '@marketplace/commissions/seller-invoices/widget-disputed-lines'
    ).then((m) => m.DisputedLinesWidget),
  'payout-runs/next-payout': () =>
    import('@marketplace/commissions/payout-runs/widget-next-payout').then(
      (m) => m.NextPayoutWidget,
    ),
  'payout-runs/held-amount': preset('records/explorer/record-breakdown', {
    kind: 'payout',
    title: 'Money by state',
    empty: 'There are no payouts',
    by: 'status',
    sum: 'amount',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'payout-runs/failed-transfers': preset('records/explorer/record-list', {
    kind: 'payout',
    title: 'Failed transfers',
    empty: 'Every transfer arrived',
    as: 'table',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'failed' }],
    link: 'commissions/payout-runs/payout-run',
    whenEmpty: 'say',
  }),
  'reserves-holds/negative-balances': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'Negative balances',
    empty: 'No balance is below zero',
    as: 'rows',
    filters: [{ name: 'status', value: 'blocked' }],
    link: 'listing/sellers',
    whenEmpty: 'say',
  }),
  'reserves-holds/release-queue': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Release queue',
    empty: 'Nothing waits for release',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'authorized' }],
    link: 'commissions/reserves-holds/rolling-reserve',
    whenEmpty: 'say',
  }),
  'reserves-holds/exposure': () =>
    import('@marketplace/commissions/reserves-holds/widget-exposure').then(
      (m) => m.ExposureWidget,
    ),
  'reconciliation/difference-today': () =>
    import(
      '@marketplace/commissions/reconciliation/widget-difference-today'
    ).then((m) => m.DifferenceTodayWidget),
  'reconciliation/unmatched-lines': preset('records/explorer/record-list', {
    kind: 'bank-transaction',
    title: 'Unmatched lines',
    empty: 'Every line is matched',
    as: 'table',
    sort: '-bookedAt',
    filters: [{ name: 'status', value: 'new' }],
    link: 'commissions/reconciliation/transaction-match',
    whenEmpty: 'say',
  }),
  'reconciliation/last-file': preset('records/explorer/record-list', {
    kind: 'bank-transaction',
    title: 'From the last file',
    empty: 'No file has arrived',
    as: 'table',
    sort: '-bookedAt',
    filters: [],
    link: 'commissions/reconciliation/transaction-match',
    whenEmpty: 'say',
  }),
  'tax-collection/due-to-authorities': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'ledger-entry',
      title: 'Due to authorities',
      empty: 'Nothing is due',
      by: 'accountName',
      sum: 'amount',
      partLabel: 'Account',
      valueLabel: 'Amount',
      whenEmpty: 'say',
    },
  ),
  'tax-collection/missing-tax-ids': () =>
    import(
      '@marketplace/commissions/tax-collection/widget-missing-tax-ids'
    ).then((m) => m.MissingTaxIdsWidget),
  'tax-collection/next-filing': () =>
    import('@marketplace/commissions/tax-collection/widget-next-filing').then(
      (m) => m.NextFilingWidget,
    ),
  'negotiated-terms/terms-expiring': preset('records/explorer/record-list', {
    kind: 'contract',
    title: 'Terms expiring',
    empty: 'No terms end soon',
    as: 'table',
    sort: 'endsAt',
    filters: [{ name: 'status', value: 'signed' }],
    link: 'commissions/negotiated-terms/seller-agreement',
    whenEmpty: 'say',
  }),
  'negotiated-terms/rate-exceptions': () =>
    import(
      '@marketplace/commissions/negotiated-terms/widget-rate-exceptions'
    ).then((m) => m.RateExceptionsWidget),
  'negotiated-terms/approval-queue': preset('records/explorer/record-list', {
    kind: 'contract',
    title: 'Waiting for approval',
    empty: 'Nothing waits for approval',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'review' }],
    link: 'commissions/negotiated-terms/seller-agreement',
    whenEmpty: 'say',
  }),
  'revenue-planning/forecast-gap': preset('records/explorer/record-list', {
    kind: 'goal',
    title: 'Forecast gap',
    empty: 'The plan holds',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'at-risk' }],
    link: 'commissions/revenue-planning/revenue-scenario',
    whenEmpty: 'say',
  }),
  'revenue-planning/best-scenario': () =>
    import(
      '@marketplace/commissions/revenue-planning/widget-best-scenario'
    ).then((m) => m.BestScenarioWidget),
  'revenue-planning/driver-changes': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Driver changes',
    empty: 'No figure changed',
    as: 'table',
    filters: [],
    whenEmpty: 'say',
  }),
};
