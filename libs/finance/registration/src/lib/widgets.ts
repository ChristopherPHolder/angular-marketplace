// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'month-end/closing-progress': () =>
    import('@marketplace/finance/month-end/widget-closing-progress').then(
      (m) => m.ClosingProgressWidget,
    ),
};
