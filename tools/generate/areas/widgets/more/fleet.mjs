/** What the widgets of the fleet show: who is out, what is late, what needs a workshop. */
import { chart } from '../../families/numbers.mjs';
import { several } from '../../families/about.mjs';
import { collection } from '../../families/collection.mjs';
import { spotlight } from '../../families/telling.mjs';
import { only } from '../own/company.mjs';

export default {
  'today/drivers-on-the-road': collection({
    entity: 'route',
    doc: 'The tours of the drivers, and who is on them.',
    title: 'Drivers on the road',
    empty: 'Nobody is on the road',
    as: 'rows',
  }),
  'routes/late-stops': only(
    { status: 'delayed' },
    {
      entity: 'shipment',
      doc: 'Deliveries that take longer than promised.',
      title: 'Late stops',
      empty: 'Everything is on time',
      sort: 'expectedAt',
      as: 'compact rows',
    },
  ),
  'my-tour/next-stop': spotlight({
    entity: 'shipment',
    doc: 'The parcel to bring next.',
    title: 'Your next stop',
    filters: "status: 'out-for-delivery'",
    with: "status: 'out-for-delivery'",
    sort: 'expectedAt',
    empty: 'You have no stops left',
    path: 'fleet/my-tour',
    linkLabel: 'Open my tour',
  }),
  'vehicles/vehicles-off-the-road': collection({
    entity: 'vehicle',
    doc: 'Vehicles, so the ones in the workshop are not planned.',
    title: 'Vehicles to look after',
    empty: 'There are no vehicles',
    as: 'cards',
  }),
  'maintenance/next-inspections': only(
    { kind: 'maintenance' },
    {
      entity: 'task',
      doc: 'Checks and repairs that are due, the soonest first.',
      title: 'Next inspections',
      empty: 'Nothing is due',
      sort: 'dueAt',
      as: 'list',
    },
  ),
  'time-windows/bookable-times': collection({
    entity: 'delivery-area',
    doc: 'Where buyers can book a time for their delivery.',
    title: 'Where times can be booked',
    empty: 'No delivery areas are set up',
    as: 'compact rows',
  }),
  'failed-deliveries/failed-today': only(
    { status: 'returned' },
    {
      entity: 'shipment',
      doc: 'Parcels that came back without reaching anybody.',
      title: 'Failed deliveries',
      empty: 'Every parcel found somebody',
      sort: '-sentAt',
      as: 'detailed rows',
    },
  ),
  'costs/delivery-cost-trend': chart({
    doc: 'What one delivery costs, over the last weeks.',
    title: 'Cost per delivery',
    measure: 'Cost',
    axis: 'Day',
    rows: ['Mar 1 | 12', 'Mar 2 | 18', 'Mar 3 | 9'],
    feed: (at) => {
      const base = several(at, 'metric', {
        request: '{ pageSize: 1 }',
        empty: 'Nothing was measured yet',
        seed: '{ metrics: [measured] }',
        fixtures: `const measured = metricMother.build({
  id: 'demo:1',
  points: [
    { at: '2026-03-01T12:00:00Z', value: 12 },
    { at: '2026-03-02T12:00:00Z', value: 18 },
    { at: '2026-03-03T12:00:00Z', value: 9 },
  ],
});`,
      });
      base.resources[0].isEmpty = '!rows().length';
      return {
        base: { ...base, inputs: [] },
        rowDoc: 'What it cost on one day.',
        members: `  private readonly dates = inject(Texts);
  protected readonly rows = computed(() =>
    (this.metrics.hasValue() ? (this.metrics.value()?.items[0]?.points ?? []) : []).map(
      ({ at, value }) => ({ label: this.dates.date(new Date(at)), value }),
    ),
  );`,
      };
    },
  }),
};
