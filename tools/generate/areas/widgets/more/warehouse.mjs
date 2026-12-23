/** What the widgets of the warehouse show: what waits, and where there is room. */
import { match, ranking } from '../../families/numbers.mjs';
import { collection } from '../../families/collection.mjs';
import { several } from '../../families/about.mjs';
import { only, tally } from '../own/company.mjs';

export default {
  'today/warehouse-load': ranking(
    tally({
      entity: 'task',
      by: 'status',
      groups: [
        ['open', 'Waiting to be started', 3],
        ['doing', 'Being done', 2],
        ['waiting', 'On hold', 1],
      ],
      doc: 'How much work is open, and how far it is.',
      title: 'Load of the warehouse',
      what: 'State',
      measure: 'Tasks',
      adds: true,
      empty: 'There is nothing to do right now',
    }),
  ),
  'receiving/arrivals-today': only(
    { status: 'ordered' },
    {
      entity: 'purchase-order',
      doc: 'Goods that are on their way, the next first.',
      title: 'Arriving next',
      empty: 'No deliveries are expected',
      sort: 'expectedAt',
      as: 'compact rows',
    },
  ),
  'places/free-space': match({
    doc: 'How much room is left, place by place.',
    title: 'Free space',
    verdicts: [
      'It is getting tight',
      'There is room for some more',
      'There is plenty of room',
    ],
    rows: ['A-01-1 | 90 | Free in this place'],
    empty: 'No storage places are set up yet',
    feed: (at) => {
      const base = several(at, 'storage-place', {
        request: '{ pageSize: 12 }',
        empty: 'No storage places are set up yet',
        seed: '{ storagePlaces: [place] }',
        fixtures: `const place = storagePlaceMother.build({ id: 'demo:1', code: 'A-01-1', capacity: 100, used: 10 });`,
      });
      base.resources[0].isEmpty = '!parts().length';
      return {
        base: { ...base, inputs: [] },
        rowDoc: 'A place, and how much of it is free.',
        members: `  protected readonly parts = computed((): readonly ${at.name}Part[] =>
    (this.storagePlaces.hasValue() ? (this.storagePlaces.value()?.items ?? []) : [])
      .filter(({ capacity }) => capacity > 0)
      .map(({ code, capacity, used }) => ({
        name: code,
        share: Math.max(0, Math.round((1 - used / capacity) * 100)),
        text: 'Free in this place',
      })),
  );`,
      };
    },
  }),
  'stock/running-low': collection({
    entity: 'stock-item',
    doc: 'What is down to the amount at which it is ordered again.',
    title: 'Running low',
    empty: 'Nothing is in stock yet',
    sort: 'quantity',
    where: '({ quantity, reorderAt }) => quantity <= reorderAt',
    as: 'rows',
  }),
  'picking/waiting-picks': only(
    { status: 'paid' },
    {
      entity: 'order',
      doc: 'Paid orders that nobody has picked yet, the oldest first.',
      title: 'Waiting to be picked',
      empty: 'Everything is picked',
      sort: 'placedAt',
      as: 'list',
    },
  ),
  'packing/packed-today': only(
    { status: 'preparing' },
    {
      entity: 'shipment',
      doc: 'Parcels that are packed and still here.',
      title: 'Packed and ready',
      empty: 'No parcels are waiting',
      sort: '-sentAt',
      as: 'compact rows',
    },
  ),
  'dispatch/next-pickups': only(
    { status: 'preparing' },
    {
      entity: 'shipment',
      doc: 'What the carriers take next, by when it should arrive.',
      title: 'Next pickups',
      empty: 'Nothing is waiting for a carrier',
      sort: 'expectedAt',
      as: 'detailed rows',
    },
  ),
  'stocktaking/last-count': collection({
    entity: 'stock-item',
    doc: 'What was counted last.',
    title: 'Counted recently',
    empty: 'Nothing was counted yet',
    sort: '-countedAt',
    as: 'compact rows',
  }),
  'returned-goods/returns-to-check': only(
    { status: 'open' },
    {
      entity: 'claim',
      doc: 'Parcels that came back and wait for a look.',
      title: 'Returns to check',
      empty: 'Nothing came back',
      sort: 'openedAt',
      as: 'detailed rows',
    },
  ),
};
