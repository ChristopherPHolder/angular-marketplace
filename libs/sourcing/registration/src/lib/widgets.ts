// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'supplier-changes/turnaround-time': () =>
    import(
      '@marketplace/sourcing/supplier-changes/widget-turnaround-time'
    ).then((m) => m.TurnaroundTimeWidget),
};
