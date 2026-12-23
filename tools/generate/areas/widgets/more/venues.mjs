/** `venues`: what goes on at the doors. */
import { collection } from '../../families/collection.mjs';
import { stat } from '../../families/numbers.mjs';

export default {
  'home/tickets-sold': collection({
    entity: 'venue-event',
    doc: 'The events on sale and how they sell.',
    title: 'Selling now',
    empty: 'Nothing is on sale',
    filters: "status: 'on-sale'",
    with: "status: 'on-sale'",
  }),
  'entry/people-inside': stat({
    doc: 'How many are inside right now.',
    title: 'People inside',
    counts: [['Inside', "this.store.count({ status: 'inside' })"]],
    expected: {
      seed: "{ tickets: ticketMother.list(3, { status: 'inside' }) }",
      value: 3,
    },
    testing: ['entities/ticket/testing'],
  }),
  'programs/program-today': collection({
    entity: 'venue-event',
    doc: 'What is on next.',
    title: 'Coming up',
    empty: 'Nothing is planned',
    sort: 'startsAt',
  }),
};
