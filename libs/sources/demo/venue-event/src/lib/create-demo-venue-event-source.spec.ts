import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { VenueEventDraft } from '@marketplace/entities/venue-event/model';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoVenueEventSource } from './create-demo-venue-event-source';

const harbour = mergeConfiguration({ market: 'harbour', name: 'Harbour' });
const draft: VenueEventDraft = {
  title: 'Small Hours',
  kind: 'concert',
  venueId: 'demo:1',
  startsAt: '2026-05-01T19:00:00Z',
  endsAt: '2026-05-01T22:00:00Z',
  ticketsEach: 6,
  resaleLimit: 100,
  zones: [
    {
      id: 'all',
      name: 'Everywhere',
      color: '1',
      price: { amount: 30, currency: 'EUR' },
      places: ['A', 'F'],
    },
  ],
};

describe(createDemoVenueEventSource, () => {
  it.effect('counts what the tickets say', () =>
    Effect.gen(function* () {
      const { events, tickets } = yield* setup();

      const [event] = yield* events.find(['demo:5']);

      const taken = tickets.filter(
        ({ eventId, status }) => eventId === 'demo:5' && status !== 'cancelled',
      );
      const seats = taken
        .map(({ placeId }) => placeId)
        .filter((id) => !id.startsWith('F/'));
      expect(event.sold).toBe(
        taken.filter(({ status }) => status !== 'reserved').length,
      );
      expect(event.unavailable).toEqual(expect.arrayContaining(seats));
      expect(event.left).toEqual([
        { partId: 'F', places: 60 - (taken.length - seats.length) },
      ]);
      expect(event.capacity).toBeGreaterThan(event.sold);
      expect(event).toMatchObject({
        venueName: 'Tidewater Hall',
        managerName: 'Noor Vale',
      });
    }),
  );

  it.effect('counts a ticket that was sold a moment ago', () =>
    Effect.gen(function* () {
      const { events, connection } = yield* setup();
      const { id } = yield* events.create(draft);
      const sales = connection.market(harbour).table<{
        id: string;
        eventId: string;
        placeId: string;
        status: string;
        price: { amount: number; currency: string };
      }>(
        'ticket',
        ({ id }) => id,
        () => [],
      );

      sales.put({
        id: 'demo:1',
        eventId: id,
        placeId: 'A/1/1',
        status: 'inside',
        price: { amount: 30, currency: 'EUR' },
      });

      expect(yield* events.find([id])).toMatchObject([
        { sold: 1, inside: 1, unavailable: ['A/1/1'], revenue: { amount: 30 } },
      ]);
      expect(
        (yield* events.list({ sort: '-sold', pageSize: 1 })).items,
      ).toMatchObject([{ id }]);
    }),
  );

  it.effect('gives back what was held for too long', () =>
    Effect.gen(function* () {
      const { events } = yield* setup();
      const hold = {
        id: 'press',
        name: 'Press',
        reason: 'press' as const,
        places: ['A/1'],
        until: '2026-03-10T12:00:00Z',
      };
      const { id, unavailable } = yield* events.create({
        ...draft,
        holds: [hold],
      });
      expect(unavailable).toHaveLength(14);

      yield* TestClock.adjust('1 day');

      expect(yield* events.find([id])).toMatchObject([{ unavailable: [] }]);
    }),
  );

  it.effect('never holds a seat somebody bought in the meantime', () =>
    Effect.gen(function* () {
      const { events } = yield* setup();
      const [{ unavailable, holds = [] }] = yield* events.find(['demo:5']);
      const held = holds.flatMap(({ places }) => places);
      const sold = unavailable.find((place) => !held.includes(place)) ?? '';
      const hold = (place: string) => ({
        id: 'press',
        name: 'Press',
        reason: 'press' as const,
        places: [place],
      });

      expect(
        yield* Effect.flip(
          events.change('demo:5', { holds: [...holds, hold(sold)] }),
        ),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'One of these places is sold or in somebody’s basket',
      });
    }),
  );

  it.effect('starts as a draft, and only goes on sale with a price', () =>
    Effect.gen(function* () {
      const { events } = yield* setup();
      const { id, status, capacity } = yield* events.create({
        ...draft,
        zones: [],
      });
      expect({ status, capacity }).toEqual({ status: 'draft', capacity: 0 });

      expect(
        yield* Effect.flip(events.change(id, { status: 'on-sale' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'No place has a price yet',
      });
      expect(
        yield* events.change(id, { status: 'on-sale', zones: draft.zones }),
      ).toMatchObject({ status: 'on-sale' });
      expect(
        yield* Effect.flip(events.change(id, { status: 'draft' })),
      ).toMatchObject({
        _tag: 'Conflict',
      });
    }),
  );

  it.effect('stays in its hall once there are tickets for it', () =>
    Effect.gen(function* () {
      const { events } = yield* setup();

      expect(
        yield* Effect.flip(events.change('demo:5', { venueId: 'demo:2' })),
      ).toMatchObject({
        message: 'There are tickets for the other hall',
      });
    }),
  );
});

const setup = Effect.fnUntraced(function* () {
  const firstDay = new Date('2026-03-09T12:00:00Z');
  yield* TestClock.setTime(firstDay.getTime());
  const connection = createDemoConnection({ firstDay });
  return {
    connection,
    events: createDemoVenueEventSource(harbour, connection),
    tickets: connection.market(harbour).world.venues.tickets,
  };
});
