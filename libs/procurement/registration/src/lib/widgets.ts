// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'purchase-lists/list-total': () =>
    import('@marketplace/procurement/purchase-lists/widget-list-total').then(
      (m) => m.ListTotalWidget,
    ),
};
