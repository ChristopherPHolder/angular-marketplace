// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/workshop-load': preset('records/explorer/record-breakdown', {
    kind: 'repair',
    title: 'Workshop load',
    empty: 'The workshop has nothing to do',
    by: 'status',
    partLabel: 'Step',
    valueLabel: 'Repairs',
    whenEmpty: 'say',
  }),
  'intake/waiting-items': preset('records/explorer/record-list', {
    kind: 'repair',
    title: 'Waiting to be looked at',
    empty: 'Nothing waits to be looked at',
    as: 'rows',
    sort: 'receivedAt',
    filters: [{ name: 'status', value: 'received' }],
    whenEmpty: 'say',
  }),
  'grading/grades-this-month': () =>
    import('@marketplace/repairs/grading/widget-grades-this-month').then(
      (m) => m.GradesThisMonthWidget,
    ),
  'jobs/repair-status': () =>
    import('@marketplace/repairs/jobs/widget-repair-status').then(
      (m) => m.RepairStatusWidget,
    ),
  'estimates/estimates-to-approve': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Estimates to approve',
    empty: 'No estimate waits for a yes',
    as: 'table',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'offered' }],
    whenEmpty: 'say',
  }),
  'spare-parts/missing-parts': () =>
    import('@marketplace/repairs/spare-parts/widget-missing-parts').then(
      (m) => m.MissingPartsWidget,
    ),
  'resale/resale-value': () =>
    import('@marketplace/repairs/resale/widget-resale-value').then(
      (m) => m.ResaleValueWidget,
    ),
  'trade-in/trade-in-value': () =>
    import('@marketplace/repairs/trade-in/widget-trade-in-value').then(
      (m) => m.TradeInValueWidget,
    ),
};
