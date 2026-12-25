// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'today/completeness-of-products': () =>
    import(
      '@marketplace/product-data/today/widget-completeness-of-products'
    ).then((m) => m.CompletenessOfProductsWidget),
};
