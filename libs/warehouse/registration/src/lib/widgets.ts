// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'places/free-space': () =>
    import('@marketplace/warehouse/places/widget-free-space').then(
      (m) => m.FreeSpaceWidget,
    ),
};
