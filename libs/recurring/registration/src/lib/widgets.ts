// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/recurring-revenue': preset('records/explorer/record-breakdown', {
    kind: 'subscription',
    title: 'Revenue by period',
    empty: 'Nobody has subscribed',
    by: 'period',
    sum: 'price',
    partLabel: 'Period',
    valueLabel: 'Revenue',
    whenEmpty: 'say',
  }),
  'home/new-this-week': () =>
    import('@marketplace/recurring/home/widget-new-this-week').then(
      (m) => m.NewThisWeekWidget,
    ),
  'home/churn-today': preset('records/explorer/record-list', {
    kind: 'subscription',
    title: 'Cancelled',
    empty: 'Nobody cancelled',
    as: 'rows',
    sort: '-startedAt',
    filters: [{ name: 'status', value: 'cancelled' }],
    link: 'recurring/home/subscription-file',
    whenEmpty: 'say',
  }),
  'plans/popular-plan': preset('records/explorer/record-list', {
    kind: 'plan',
    title: 'Popular plans',
    empty: 'No plan is offered',
    as: 'grid',
    count: 3,
    sort: '-subscribers',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'recurring/plans/subscription-plan',
    whenEmpty: 'say',
  }),
  'plans/trial-conversion': () =>
    import('@marketplace/recurring/plans/widget-trial-conversion').then(
      (m) => m.TrialConversionWidget,
    ),
  'plans/plan-margin': () =>
    import('@marketplace/recurring/plans/widget-plan-margin').then(
      (m) => m.PlanMarginWidget,
    ),
  'usage/usage-spikes': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Highest usage',
    empty: 'Nothing is measured',
    as: 'table',
    count: 5,
    sort: '-value',
    filters: [],
    link: 'recurring/usage/usage-meter',
    whenEmpty: 'say',
  }),
  'usage/unbilled-usage': preset('records/explorer/record-list', {
    kind: 'subscription',
    title: 'Usage still to bill',
    empty: 'All usage is billed',
    as: 'rows',
    sort: 'nextAt',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'usage/meter-status': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Meters by group',
    empty: 'No meter is set up',
    by: 'group',
    partLabel: 'Group',
    valueLabel: 'Meters',
    whenEmpty: 'say',
  }),
  'billing-runs/next-run': () =>
    import('@marketplace/recurring/billing-runs/widget-next-run').then(
      (m) => m.NextRunWidget,
    ),
  'billing-runs/invoices-held': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Bills held back',
    empty: 'No bill is held',
    as: 'table',
    sort: '-issuedAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'recurring/billing-runs/billing-run',
    whenEmpty: 'say',
  }),
  'billing-runs/run-duration': () =>
    import('@marketplace/recurring/billing-runs/widget-run-duration').then(
      (m) => m.RunDurationWidget,
    ),
  'dunning/at-risk-revenue': preset('records/explorer/record-breakdown', {
    kind: 'subscription',
    title: 'Money at risk',
    empty: 'Everybody has paid',
    by: 'status',
    sum: 'price',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'dunning/retry-queue': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Payments to try again',
    empty: 'No payment failed',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'failed' }],
    link: 'recurring/dunning/recovery-case',
    whenEmpty: 'say',
  }),
  'dunning/expiring-cards': () =>
    import('@marketplace/recurring/dunning/widget-expiring-cards').then(
      (m) => m.ExpiringCardsWidget,
    ),
  'delivery-schedules/next-boxes': () =>
    import('@marketplace/recurring/delivery-schedules/widget-next-boxes').then(
      (m) => m.NextBoxesWidget,
    ),
  'delivery-schedules/packing-demand': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'shipment',
      title: 'Shipments by carrier',
      empty: 'Nothing is to be packed',
      by: 'carrier',
      sum: 'parcels',
      partLabel: 'Carrier',
      valueLabel: 'Parcels',
      whenEmpty: 'say',
    },
  ),
  'delivery-schedules/paused-schedules': preset(
    'records/explorer/record-list',
    {
      kind: 'subscription',
      title: 'Paused deliveries',
      empty: 'Nobody paused',
      as: 'rows',
      sort: 'nextAt',
      filters: [{ name: 'status', value: 'paused' }],
      whenEmpty: 'say',
    },
  ),
  'boxes/this-month-s-box': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'In this month’s box',
    empty: 'The box is not put together yet',
    as: 'grid',
    count: 4,
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'recurring/boxes/box-edition',
    whenEmpty: 'say',
  }),
  'boxes/swap-deadline': () =>
    import('@marketplace/recurring/boxes/widget-swap-deadline').then(
      (m) => m.SwapDeadlineWidget,
    ),
  'boxes/stock-for-boxes': () =>
    import('@marketplace/recurring/boxes/widget-stock-for-boxes').then(
      (m) => m.StockForBoxesWidget,
    ),
  'retention/save-rate': () =>
    import('@marketplace/recurring/retention/widget-save-rate').then(
      (m) => m.SaveRateWidget,
    ),
  'retention/cancel-reasons': () =>
    import('@marketplace/recurring/retention/widget-cancel-reasons').then(
      (m) => m.CancelReasonsWidget,
    ),
  'retention/offers-running': preset('records/explorer/record-list', {
    kind: 'segment',
    title: 'Groups with offers',
    empty: 'No offer is running',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'entitlements/seats-in-use': () =>
    import('@marketplace/recurring/entitlements/widget-seats-in-use').then(
      (m) => m.SeatsInUseWidget,
    ),
  'entitlements/expiring-access': preset('records/explorer/record-list', {
    kind: 'subscription',
    title: 'Access ending',
    empty: 'No access ends soon',
    as: 'table',
    sort: 'nextAt',
    filters: [{ name: 'status', value: 'cancelled' }],
    whenEmpty: 'say',
  }),
  'entitlements/over-used': () =>
    import('@marketplace/recurring/entitlements/widget-over-used').then(
      (m) => m.OverUsedWidget,
    ),
  'trials/trials-ending': preset('records/explorer/record-list', {
    kind: 'subscription',
    title: 'Trials that end',
    empty: 'No trial is running',
    as: 'rows',
    sort: 'nextAt',
    filters: [{ name: 'status', value: 'trial' }],
    whenEmpty: 'say',
  }),
  'trials/activation-rate': preset('records/explorer/record-breakdown', {
    kind: 'subscription',
    title: 'Subscribers by state',
    empty: 'Nobody is trying',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Subscribers',
    whenEmpty: 'say',
  }),
  'trials/extension-requests': () =>
    import('@marketplace/recurring/trials/widget-extension-requests').then(
      (m) => m.ExtensionRequestsWidget,
    ),
  'memberships/member-count': preset('records/explorer/record-breakdown', {
    kind: 'plan',
    title: 'Members by plan',
    empty: 'No plan has members',
    by: 'name',
    sum: 'subscribers',
    partLabel: 'Plan',
    valueLabel: 'Members',
    whenEmpty: 'say',
  }),
  'memberships/benefit-use': () =>
    import('@marketplace/recurring/memberships/widget-benefit-use').then(
      (m) => m.BenefitUseWidget,
    ),
  'memberships/renewals-due': preset('records/explorer/record-list', {
    kind: 'plan',
    title: 'Plans being renewed',
    empty: 'No plan is offered',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'recurring/memberships/member-tier',
    whenEmpty: 'say',
  }),
  'revenue-schedules/recognised-this-month': () =>
    import(
      '@marketplace/recurring/revenue-schedules/widget-recognised-this-month'
    ).then((m) => m.RecognisedThisMonthWidget),
  'revenue-schedules/deferred-balance': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'ledger-entry',
      title: 'Balance by side',
      empty: 'The balance is empty',
      by: 'side',
      sum: 'amount',
      partLabel: 'Side',
      valueLabel: 'Amount',
      whenEmpty: 'say',
    },
  ),
  'revenue-schedules/unposted-lines': preset('records/explorer/record-list', {
    kind: 'ledger-entry',
    title: 'Lines to post',
    empty: 'Every line is posted',
    as: 'table',
    sort: 'bookedOn',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'recurring/revenue-schedules/revenue-schedule',
    whenEmpty: 'say',
  }),
};
