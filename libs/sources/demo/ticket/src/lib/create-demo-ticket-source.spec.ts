import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { TicketDraft } from '@marketplace/entities/ticket/model';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoTicketSource } from './create-demo-ticket-source';

const harbour = mergeConfiguration({ market: 'harbour', name: 'Harbour' });
/** Low Tide, the second evening: more than half of the hall is free. */
const eventId = 'demo:5';
const draft: TicketDraft = {
  eventId,
  placeId: 'F/60',
  channel: 'door',
  needsProof: false,
};

describe(createDemoTicketSource, () => {
  it.effect('sold every place at most once before the first day', () =>
    Effect.gen(function* () {
      const { tickets } = yield* setup();

      const { items } = yield* tickets.list({ pageSize: 5000 });

      const taken = items
        .filter(({ status }) => status !== 'cancelled')
        .map((one) => `${one.eventId} ${one.placeId}`);
      expect(new Set(taken).size).toBe(taken.length);
      expect(taken.length).toBeGreaterThan(500);
      // Something unknown would be shown by its id, and a place without a price as nothing.
      const names = items.flatMap((one) => [
        one.eventName,
        one.buyerName,
        one.seasonName,
        one.zoneName,
      ]);
      expect(
        names.filter((name) => name === '' || name?.startsWith('demo:')),
      ).toEqual([]);
      expect(new Set(items.map(({ code }) => code)).size).toBe(items.length);
    }),
  );

  describe('when many people want the same place', () => {
    it.effect('gives it to one of them', () =>
      Effect.gen(function* () {
        const { tickets, freeSeats } = yield* setup();
        const [seat] = yield* freeSeats();

        const answers = yield* Effect.all(
          Array.from({ length: 40 }, () =>
            tickets.hold({ eventId, places: [seat] }),
          ),
          { concurrency: 'unbounded' },
        );

        const winners = answers.filter(({ holdCode }) => holdCode);
        expect(winners).toHaveLength(1);
        expect(winners[0].tickets).toMatchObject([
          { placeId: seat, status: 'reserved' },
        ]);
        expect(answers.filter(({ gone }) => gone.includes(seat))).toHaveLength(
          39,
        );
      }),
    );

    it.effect('gives it to one of them at the door and online together', () =>
      Effect.gen(function* () {
        const { tickets, freeSeats } = yield* setup();
        const [seat] = yield* freeSeats();

        const [online, atTheDoor] = yield* Effect.all(
          [
            tickets.hold({ eventId, places: [seat] }),
            Effect.flip(tickets.create({ ...draft, placeId: seat })),
          ],
          { concurrency: 'unbounded' },
        );

        expect(online).toMatchObject({ tickets: [{ placeId: seat }] });
        expect(atTheDoor).toMatchObject({
          _tag: 'Conflict',
          message: 'Somebody else has this place',
        });
      }),
    );

    it.effect('never lets more people stand than there is room', () =>
      Effect.gen(function* () {
        const { tickets } = yield* setup();

        const answers = yield* Effect.all(
          Array.from({ length: 30 }, () =>
            tickets.hold({ eventId, places: ['F', 'F', 'F'] }),
          ),
          { concurrency: 'unbounded' },
        );

        const { items } = yield* tickets.list({
          filters: { eventId },
          pageSize: 5000,
        });
        const standing = items.filter(
          ({ placeId, status }) =>
            placeId.startsWith('F/') && status !== 'cancelled',
        );
        expect(standing.length).toBeLessThanOrEqual(60);
        expect(new Set(standing.map(({ placeId }) => placeId)).size).toBe(
          standing.length,
        );
        expect(answers.some(({ holdCode }) => !holdCode)).toBe(true);
      }),
    );
  });

  describe('a hold', () => {
    it.effect(
      'is for all of the places, or only for the rest if somebody wants that',
      () =>
        Effect.gen(function* () {
          const { tickets, freeSeats } = yield* setup();
          const [first, second] = yield* freeSeats();
          yield* tickets.hold({ eventId, places: [first] });

          const none = yield* tickets.hold({
            eventId,
            places: [first, second],
          });
          const rest = yield* tickets.hold({
            eventId,
            places: [first, second],
            keepRest: true,
          });

          expect(none).toEqual({ tickets: [], gone: [first] });
          expect(rest).toMatchObject({
            tickets: [{ placeId: second }],
            gone: [first],
          });
        }),
    );

    it.effect(
      'ends by itself, and then the place is free for the next one',
      () =>
        Effect.gen(function* () {
          const { tickets, freeSeats } = yield* setup();
          const [seat] = yield* freeSeats();
          const { holdCode = '', until } = yield* tickets.hold({
            eventId,
            places: [seat],
          });
          expect(until).toBe('2026-03-09T12:10:00.000Z');

          yield* TestClock.adjust('10 minutes');
          const next = yield* tickets.hold({ eventId, places: [seat] });

          expect(next.gone).toEqual([]);
          expect(yield* Effect.flip(tickets.confirm(holdCode))).toMatchObject({
            _tag: 'Conflict',
          });
          expect(yield* tickets.confirm(next.holdCode ?? '')).toMatchObject([
            { placeId: seat, status: 'valid' },
          ]);
        }),
    );

    it.effect(
      'becomes tickets with names once they have paid, and is no longer in the way when let go',
      () =>
        Effect.gen(function* () {
          const { tickets, freeSeats } = yield* setup();
          const [first, second, third] = yield* freeSeats();
          const kept = yield* tickets.hold({
            eventId,
            places: [first, second],
          });
          const dropped = yield* tickets.hold({ eventId, places: [third] });

          const paid = yield* tickets.confirm(kept.holdCode ?? '', {
            buyerId: 'demo:1',
            holderNames: ['Ada Field', 'Bo Reed'],
          });
          yield* tickets.release(dropped.holdCode ?? '');
          yield* tickets.release(dropped.holdCode ?? '');

          expect(paid).toMatchObject([
            {
              status: 'valid',
              holderName: 'Ada Field',
              buyerName: 'Ada Field',
            },
            { status: 'valid', holderName: 'Bo Reed' },
          ]);
          expect(paid[0].reservedUntil).toBeUndefined();
          expect(
            yield* tickets.hold({ eventId, places: [third] }),
          ).toMatchObject({
            gone: [],
          });
        }),
    );

    it.effect(
      'costs less for those who show why, one place for each time it was asked',
      () =>
        Effect.gen(function* () {
          const { tickets, freeSeats } = yield* setup();
          const [seat] = yield* freeSeats();

          const { tickets: held } = yield* tickets.hold({
            eventId,
            places: [seat, 'F', 'F'],
            reduced: ['F'],
          });

          expect(held.map(({ needsProof }) => needsProof)).toEqual([
            false,
            true,
            false,
          ]);
          expect(held[1].price.amount).toBeLessThan(held[2].price.amount);
        }),
    );

    it.effect('knows which desk took the money', () =>
      Effect.gen(function* () {
        const { tickets, freeSeats } = yield* setup();
        const { holdCode = '' } = yield* tickets.hold({
          eventId,
          places: (yield* freeSeats()).slice(0, 1),
        });

        const paid = yield* tickets.confirm(holdCode, {
          channel: 'door',
          desk: 'Main desk',
          paidWith: 'cash',
        });

        expect(paid).toMatchObject([
          { channel: 'door', desk: 'Main desk', paidWith: 'cash' },
        ]);
      }),
    );

    it.effect('needs an event on sale, and has a limit for each person', () =>
      Effect.gen(function* () {
        const { tickets, freeSeats } = yield* setup();
        const seats = yield* freeSeats();

        expect(
          yield* Effect.flip(
            tickets.hold({ eventId: 'demo:12', places: seats.slice(0, 1) }),
          ),
        ).toMatchObject({ _tag: 'Conflict' });
        expect(
          yield* Effect.flip(
            tickets.hold({ eventId: 'demo:99', places: ['A/1/1'] }),
          ),
        ).toMatchObject({ _tag: 'NotFound' });
        expect(
          yield* Effect.flip(
            tickets.hold({ eventId, places: seats.slice(0, 9) }),
          ),
        ).toMatchObject({ _tag: 'Invalid' });
      }),
    );
  });

  it.effect('knows itself what a place costs', () =>
    Effect.gen(function* () {
      const { tickets } = yield* setup();
      const sent = {
        ...draft,
        price: { amount: 1, currency: 'EUR' },
      } as TicketDraft;

      const full = yield* tickets.create(sent);
      const season = yield* tickets.create({
        ...sent,
        placeId: 'F/59',
        channel: 'season',
        seasonId: 'demo:1',
      });
      const guest = yield* tickets.create({
        ...sent,
        placeId: 'F/58',
        channel: 'guest',
      });

      expect(full.price.amount).toBeGreaterThan(1);
      expect(season.price.amount).toBeCloseTo(full.price.amount * 0.8);
      expect(guest.price.amount).toBe(0);
      expect(full).toMatchObject({
        zoneName: 'Front of stage',
        placeName: 'Front of stage',
      });
    }),
  );

  it.effect('refuses a place this hall does not have', () =>
    Effect.gen(function* () {
      const { tickets } = yield* setup();

      expect(
        yield* Effect.flip(tickets.create({ ...draft, placeId: 'Z/1/1' })),
      ).toMatchObject({ _tag: 'Conflict' });
    }),
  );

  it.effect('lets nobody make money with a resale', () =>
    Effect.gen(function* () {
      const { tickets } = yield* setup();
      const { id, price } = yield* tickets.create(draft);
      const more = { amount: price.amount + 0.01, currency: price.currency };

      expect(
        yield* Effect.flip(tickets.change(id, { status: 'offered' })),
      ).toMatchObject({ _tag: 'Conflict' });
      expect(
        yield* Effect.flip(
          tickets.change(id, { status: 'offered', askingPrice: more }),
        ),
      ).toMatchObject({ _tag: 'Conflict' });
      expect(
        yield* tickets.change(id, { status: 'offered', askingPrice: price }),
      ).toMatchObject({ status: 'offered' });
      expect(
        (yield* tickets.change(id, { status: 'valid' })).askingPrice,
      ).toBeUndefined();
    }),
  );

  it.effect(
    'gives a cancelled place to somebody else, and does not take it away again',
    () =>
      Effect.gen(function* () {
        const { tickets } = yield* setup();
        const first = yield* tickets.create(draft);
        yield* tickets.change(first.id, { status: 'cancelled' });

        expect(yield* tickets.create(draft)).toMatchObject({
          status: 'valid',
          placeId: 'F/60',
        });
        expect(
          yield* Effect.flip(tickets.change(first.id, { status: 'valid' })),
        ).toMatchObject({ _tag: 'Conflict' });
      }),
  );

  it.effect('writes down when somebody came in, once', () =>
    Effect.gen(function* () {
      const { tickets } = yield* setup();
      const { id } = yield* tickets.create(draft);

      yield* tickets.change(id, { status: 'inside' });
      yield* TestClock.adjust('30 minutes');
      yield* tickets.change(id, { status: 'outside' });
      const back = yield* tickets.change(id, { status: 'inside' });

      expect(back.enteredAt).toBe('2026-03-09T12:00:00.000Z');
    }),
  );
});

const setup = Effect.fnUntraced(function* () {
  const firstDay = new Date('2026-03-09T12:00:00Z');
  yield* TestClock.setTime(firstDay.getTime());
  const connection = createDemoConnection({ firstDay });
  const tickets = createDemoTicketSource(harbour, connection);
  /** Seats in the stalls nobody has bought. */
  const freeSeats = Effect.fnUntraced(function* () {
    const { items } = yield* tickets.list({
      filters: { eventId },
      pageSize: 5000,
    });
    const taken = new Set(
      items
        .filter(({ status }) => status !== 'cancelled')
        .map(({ placeId }) => placeId),
    );
    return Array.from({ length: 4 }, (_, row) => row + 1)
      .flatMap((row) =>
        Array.from({ length: 14 }, (_, seat) => `A/${row}/${seat + 1}`),
      )
      .filter((id) => !taken.has(id) && !id.startsWith('A/3/'));
  });
  return { tickets, freeSeats };
});
