// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'win-back/customers-at-risk': () =>
    import('@marketplace/customers/win-back/widget-customers-at-risk').then(
      (m) => m.CustomersAtRiskWidget,
    ),
};
