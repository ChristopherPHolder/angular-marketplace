// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/time-saved': () =>
    import('@marketplace/automation/home/widget-time-saved').then(
      (m) => m.TimeSavedWidget,
    ),
  'runs/failed-runs': () =>
    import('@marketplace/automation/runs/widget-failed-runs').then(
      (m) => m.FailedRunsWidget,
    ),
  'approvals/my-approvals': () =>
    import('@marketplace/automation/approvals/widget-my-approvals').then(
      (m) => m.MyApprovalsWidget,
    ),
  'schedules/next-runs': () =>
    import('@marketplace/automation/schedules/widget-next-runs').then(
      (m) => m.NextRunsWidget,
    ),
  'connectors/connector-health': () =>
    import('@marketplace/automation/connectors/widget-connector-health').then(
      (m) => m.ConnectorHealthWidget,
    ),
};
