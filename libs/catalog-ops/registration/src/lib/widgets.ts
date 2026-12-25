// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'offers/price-gaps': () =>
    import('@marketplace/catalog-ops/offers/widget-price-gaps').then(
      (m) => m.PriceGapsWidget,
    ),
  'content-enrichment/lift-estimate': () =>
    import(
      '@marketplace/catalog-ops/content-enrichment/widget-lift-estimate'
    ).then((m) => m.LiftEstimateWidget),
};
