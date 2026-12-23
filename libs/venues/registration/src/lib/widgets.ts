// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/tickets-sold': preset('records/explorer/record-list', {
    kind: 'venue-event',
    title: 'Selling now',
    empty: 'Nothing is on sale',
    as: 'grid',
    filters: [{ name: 'status', value: 'on-sale' }],
    whenEmpty: 'say',
  }),
  'price-plans/places-left': () =>
    import('@marketplace/venues/price-plans/widget-places-left').then(
      (m) => m.PlacesLeftWidget,
    ),
  'entry/people-inside': () =>
    import('@marketplace/venues/entry/widget-people-inside').then(
      (m) => m.PeopleInsideWidget,
    ),
  'programs/program-today': preset('records/explorer/record-list', {
    kind: 'venue-event',
    title: 'Coming up',
    empty: 'Nothing is planned',
    as: 'grid',
    sort: 'startsAt',
    filters: [],
    whenEmpty: 'say',
  }),
};
