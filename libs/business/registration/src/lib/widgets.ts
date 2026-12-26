// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'order-lists/reorder-in-one-step': () =>
    import('@marketplace/business/order-lists/widget-reorder-in-one-step').then(
      (m) => m.ReorderInOneStepWidget,
    ),
  'quick-order/quick-order': () =>
    import('@marketplace/business/quick-order/widget-quick-order').then(
      (m) => m.QuickOrderWidget,
    ),
  'agreed-prices/your-price': () =>
    import('@marketplace/business/agreed-prices/widget-your-price').then(
      (m) => m.YourPriceWidget,
    ),
};
