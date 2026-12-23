// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/tickets-sold': () =>
    import('@marketplace/venues/home/widget-tickets-sold').then(
      (m) => m.TicketsSoldWidget,
    ),
  'price-plans/places-left': () =>
    import('@marketplace/venues/price-plans/widget-places-left').then(
      (m) => m.PlacesLeftWidget,
    ),
  'entry/people-inside': () =>
    import('@marketplace/venues/entry/widget-people-inside').then(
      (m) => m.PeopleInsideWidget,
    ),
  'programs/program-today': () =>
    import('@marketplace/venues/programs/widget-program-today').then(
      (m) => m.ProgramTodayWidget,
    ),
};
