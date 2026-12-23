// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'moderation/queue-size': () =>
    import('@marketplace/operations/moderation/widget-queue-size').then(
      (m) => m.QueueSizeWidget,
    ),
  'disputes/open-disputes': () =>
    import('@marketplace/operations/disputes/widget-open-disputes').then(
      (m) => m.OpenDisputesWidget,
    ),
  'fraud/risk-score': () =>
    import('@marketplace/operations/fraud/widget-risk-score').then(
      (m) => m.RiskScoreWidget,
    ),
  'support-desk/open-cases': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Open cases',
    empty: 'No case is open',
    as: 'grid',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'operations/support-desk/case',
    whenEmpty: 'say',
  }),
  'people/person-summary': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'New people',
    empty: 'Nobody new',
    as: 'grid',
    sort: '-joinedAt',
    filters: [],
    link: 'operations/people/person',
    whenEmpty: 'say',
  }),
  'support-access/support-access-banner': () =>
    import(
      '@marketplace/operations/support-access/widget-support-access-banner'
    ).then((m) => m.SupportAccessBannerWidget),
  'system/health-light': () =>
    import('@marketplace/operations/system/widget-health-light').then(
      (m) => m.HealthLightWidget,
    ),
};
