// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'price-plans/places-left': () =>
    import('@marketplace/venues/price-plans/widget-places-left').then(
      (m) => m.PlacesLeftWidget,
    ),
};
