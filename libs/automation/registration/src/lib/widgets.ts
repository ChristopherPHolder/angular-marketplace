// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/time-saved': preset('records/explorer/record-list', {
    kind: 'workflow',
    title: 'Time saved',
    empty: 'No workflow is on yet',
    as: 'grid',
    sort: '-minutesSaved',
    filters: [{ name: 'status', value: 'on' }],
    whenEmpty: 'say',
  }),
  'runs/failed-runs': () =>
    import('@marketplace/automation/runs/widget-failed-runs').then(
      (m) => m.FailedRunsWidget,
    ),
  'approvals/my-approvals': () =>
    import('@marketplace/automation/approvals/widget-my-approvals').then(
      (m) => m.MyApprovalsWidget,
    ),
  'schedules/next-runs': preset('records/explorer/record-list', {
    kind: 'workflow',
    title: 'Running workflows',
    empty: 'No workflow is on',
    as: 'grid',
    filters: [{ name: 'status', value: 'on' }],
    whenEmpty: 'say',
  }),
  'connectors/connector-health': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Connectors',
    empty: 'Nothing is connected',
    as: 'grid',
    filters: [],
    link: 'automation/connectors/connector',
    whenEmpty: 'say',
  }),
};
