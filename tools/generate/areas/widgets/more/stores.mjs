/** What the widgets of the stores show: sales, tills, and who waits at the counter. */
import { collection } from '../../families/collection.mjs';
import { ranking } from '../../families/numbers.mjs';
import { progress } from '../../families/telling.mjs';
import { each, only, tally } from '../own/company.mjs';

export default {
  'today/store-sales': ranking(
    tally({
      entity: 'order',
      by: 'deliveryMode',
      sum: 'total',
      groups: [
        ['pickup', 'Picked up', 3],
        ['parcel', 'Sent as a parcel', 2],
        ['freight', 'Sent as freight', 1],
      ],
      doc: 'What was sold, by how it reaches the buyer.',
      title: 'Sales by way of delivery',
      what: 'Way',
      measure: 'Sales',
      adds: true,
      empty: 'Nothing was sold yet',
    }),
  ),
  'directory/store-status': collection({
    entity: 'store',
    doc: 'Every store, and whether it is open.',
    title: 'Our stores',
    empty: 'There are no stores yet',
    sort: 'name',
    as: 'cards',
  }),
  'counter/last-receipts': collection({
    entity: 'payment',
    doc: 'What was paid last.',
    title: 'Last receipts',
    empty: 'Nothing was paid yet',
    sort: '-createdAt',
    as: 'compact rows',
  }),
  'tills/cash-difference': collection({
    entity: 'till',
    doc: 'The tills, and what is in them.',
    title: 'Tills',
    empty: 'There are no tills',
    as: 'rows',
  }),
  'pickup-desk/waiting-pickups': only(
    { status: 'ready' },
    {
      entity: 'order',
      doc: 'Orders that wait for somebody to fetch them.',
      title: 'Waiting to be picked up',
      empty: 'Nobody has an order waiting',
      sort: 'placedAt',
      as: 'list',
    },
  ),
  'store-stock/stock-in-stores': collection({
    entity: 'stock-item',
    doc: 'What is on the shelves, the most first.',
    title: 'In stock',
    empty: 'The shelves are empty',
    sort: '-quantity',
    as: 'table',
  }),
  'appointments/next-appointments': progress({
    entity: 'booking',
    doc: 'The next person who has an appointment.',
    title: 'Next appointment',
    empty: 'Nobody has an appointment',
    sort: 'startsAt',
    status: 'confirmed',
    filters: "kind: 'appointment'",
    with: "kind: 'appointment', startsAt: '2030-05-04T10:00:00Z', endsAt: '2030-05-04T10:30:00Z'",
    moments: [
      ['Booked', 'bookedAt'],
      ['Appointment', 'startsAt'],
    ],
    next: { confirmed: 'Have the goods ready before they arrive.' },
  }),
  'comparison/best-stores': ranking(
    each({
      entity: 'metric',
      name: 'label',
      number: 'value',
      examples: [
        ['Eastmere store', 42],
        ['Northfield store', 31],
        ['Lindenau store', 17],
      ],
      doc: 'Which stores do best by what is measured.',
      title: 'Stores compared',
      what: 'Store',
      measure: 'Result',
      empty: 'Nothing was measured yet',
    }),
  ),
};
