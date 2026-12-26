// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'negotiations/discount-asked': () =>
    import('@marketplace/quoting/negotiations/widget-discount-asked').then(
      (m) => m.DiscountAskedWidget,
    ),
  'bundles/bundle-savings': () =>
    import('@marketplace/quoting/bundles/widget-bundle-savings').then(
      (m) => m.BundleSavingsWidget,
    ),
};
