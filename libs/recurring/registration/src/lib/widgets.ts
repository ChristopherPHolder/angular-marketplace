// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'plans/plan-margin': () =>
    import('@marketplace/recurring/plans/widget-plan-margin').then(
      (m) => m.PlanMarginWidget,
    ),
};
