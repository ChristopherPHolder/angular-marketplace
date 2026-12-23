// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'runs/failed-runs': () =>
    import('@marketplace/automation/runs/widget-failed-runs').then(
      (m) => m.FailedRunsWidget,
    ),
};
