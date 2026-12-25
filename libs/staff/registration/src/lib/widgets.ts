// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'time-clock/clock-in': () =>
    import('@marketplace/staff/time-clock/widget-clock-in').then(
      (m) => m.ClockInWidget,
    ),
};
