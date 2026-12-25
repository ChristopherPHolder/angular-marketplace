// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'price-plans/places-left': () =>
    import('@marketplace/venues/price-plans/widget-places-left').then(
      (m) => m.PlacesLeftWidget,
    ),
  'entry/people-inside': () =>
    import('@marketplace/venues/entry/widget-people-inside').then(
      (m) => m.PeopleInsideWidget,
    ),
};
