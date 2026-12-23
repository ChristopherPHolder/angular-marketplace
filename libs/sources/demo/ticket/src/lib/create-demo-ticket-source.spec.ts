import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { TicketDraft } from '@marketplace/entities/ticket/model';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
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
  it('sold every place at most once before the first day', async () => {
    const { tickets } = setup();

    const { items } = await tickets.list({ pageSize: 5000 });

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
  });

  describe('when many people want the same place', () => {
    it('gives it to one of them', async () => {
      const { tickets, freeSeats } = setup();
      const [seat] = await freeSeats();

      const answers = await Promise.all(
        Array.from({ length: 40 }, () =>
          tickets.hold({ eventId, places: [seat] }),
        ),
      );

      const winners = answers.filter(({ holdCode }) => holdCode);
      expect(winners).toHaveLength(1);
      expect(winners[0].tickets).toMatchObject([
        { placeId: seat, status: 'reserved' },
      ]);
      expect(answers.filter(({ gone }) => gone.includes(seat))).toHaveLength(
        39,
      );
    });

    it('gives it to one of them at the door and online together', async () => {
      const { tickets, freeSeats } = setup();
      const [seat] = await freeSeats();

      const [online, atTheDoor] = await Promise.allSettled([
        tickets.hold({ eventId, places: [seat] }),
        tickets.create({ ...draft, placeId: seat }),
      ]);

      expect(online).toMatchObject({ value: { tickets: [{ placeId: seat }] } });
      expect(atTheDoor).toMatchObject({
        reason: { status: 409, message: 'Somebody else has this place' },
      });
    });

    it('never lets more people stand than there is room', async () => {
      const { tickets } = setup();

      const answers = await Promise.all(
        Array.from({ length: 30 }, () =>
          tickets.hold({ eventId, places: ['F', 'F', 'F'] }),
        ),
      );

      const { items } = await tickets.list({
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
    });
  });

  describe('a hold', () => {
    it('is for all of the places, or only for the rest if somebody wants that', async () => {
      const { tickets, freeSeats } = setup();
      const [first, second] = await freeSeats();
      await tickets.hold({ eventId, places: [first] });

      const none = await tickets.hold({ eventId, places: [first, second] });
      const rest = await tickets.hold({
        eventId,
        places: [first, second],
        keepRest: true,
      });

      expect(none).toEqual({ tickets: [], gone: [first] });
      expect(rest).toMatchObject({
        tickets: [{ placeId: second }],
        gone: [first],
      });
    });

    it('ends by itself, and then the place is free for the next one', async () => {
      const { tickets, clock, freeSeats } = setup();
      const [seat] = await freeSeats();
      const { holdCode = '', until } = await tickets.hold({
        eventId,
        places: [seat],
      });
      expect(until).toBe('2026-03-09T12:10:00.000Z');

      clock.advance({ minutes: 10 });
      const next = await tickets.hold({ eventId, places: [seat] });

      expect(next.gone).toEqual([]);
      await expect(tickets.confirm(holdCode)).rejects.toMatchObject({
        status: 409,
      });
      expect(await tickets.confirm(next.holdCode ?? '')).toMatchObject([
        { placeId: seat, status: 'valid' },
      ]);
    });

    it('becomes tickets with names once they have paid, and is no longer in the way when let go', async () => {
      const { tickets, freeSeats } = setup();
      const [first, second, third] = await freeSeats();
      const kept = await tickets.hold({ eventId, places: [first, second] });
      const dropped = await tickets.hold({ eventId, places: [third] });

      const paid = await tickets.confirm(kept.holdCode ?? '', {
        buyerId: 'demo:1',
        holderNames: ['Ada Field', 'Bo Reed'],
      });
      await tickets.release(dropped.holdCode ?? '');
      await tickets.release(dropped.holdCode ?? '');

      expect(paid).toMatchObject([
        { status: 'valid', holderName: 'Ada Field', buyerName: 'Ada Field' },
        { status: 'valid', holderName: 'Bo Reed' },
      ]);
      expect(paid[0].reservedUntil).toBeUndefined();
      expect(await tickets.hold({ eventId, places: [third] })).toMatchObject({
        gone: [],
      });
    });

    it('costs less for those who show why, one place for each time it was asked', async () => {
      const { tickets, freeSeats } = setup();
      const [seat] = await freeSeats();

      const { tickets: held } = await tickets.hold({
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
    });

    it('knows which desk took the money', async () => {
      const { tickets, freeSeats } = setup();
      const { holdCode = '' } = await tickets.hold({
        eventId,
        places: (await freeSeats()).slice(0, 1),
      });

      const paid = await tickets.confirm(holdCode, {
        channel: 'door',
        desk: 'Main desk',
        paidWith: 'cash',
      });

      expect(paid).toMatchObject([
        { channel: 'door', desk: 'Main desk', paidWith: 'cash' },
      ]);
    });

    it('needs an event on sale, and has a limit for each person', async () => {
      const { tickets, freeSeats } = setup();
      const seats = await freeSeats();

      await expect(
        tickets.hold({ eventId: 'demo:12', places: seats.slice(0, 1) }),
      ).rejects.toMatchObject({ status: 409 });
      await expect(
        tickets.hold({ eventId: 'demo:99', places: ['A/1/1'] }),
      ).rejects.toMatchObject({ status: 404 });
      await expect(
        tickets.hold({ eventId, places: seats.slice(0, 9) }),
      ).rejects.toMatchObject({ status: 400 });
    });
  });

  it('knows itself what a place costs', async () => {
    const { tickets } = setup();
    const sent = {
      ...draft,
      price: { amount: 1, currency: 'EUR' },
    } as TicketDraft;

    const full = await tickets.create(sent);
    const season = await tickets.create({
      ...sent,
      placeId: 'F/59',
      channel: 'season',
      seasonId: 'demo:1',
    });
    const guest = await tickets.create({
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
  });

  it('refuses a place this hall does not have', async () => {
    const { tickets } = setup();

    await expect(
      tickets.create({ ...draft, placeId: 'Z/1/1' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('lets nobody make money with a resale', async () => {
    const { tickets } = setup();
    const { id, price } = await tickets.create(draft);
    const more = { amount: price.amount + 0.01, currency: price.currency };

    await expect(
      tickets.change(id, { status: 'offered' }),
    ).rejects.toMatchObject({ status: 409 });
    await expect(
      tickets.change(id, { status: 'offered', askingPrice: more }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await tickets.change(id, { status: 'offered', askingPrice: price }),
    ).toMatchObject({ status: 'offered' });
    expect(
      (await tickets.change(id, { status: 'valid' })).askingPrice,
    ).toBeUndefined();
  });

  it('gives a cancelled place to somebody else, and does not take it away again', async () => {
    const { tickets } = setup();
    const first = await tickets.create(draft);
    await tickets.change(first.id, { status: 'cancelled' });

    expect(await tickets.create(draft)).toMatchObject({
      status: 'valid',
      placeId: 'F/60',
    });
    await expect(
      tickets.change(first.id, { status: 'valid' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('writes down when somebody came in, once', async () => {
    const { tickets, clock } = setup();
    const { id } = await tickets.create(draft);

    await tickets.change(id, { status: 'inside' });
    clock.advance({ minutes: 30 });
    await tickets.change(id, { status: 'outside' });
    const back = await tickets.change(id, { status: 'inside' });

    expect(back.enteredAt).toBe('2026-03-09T12:00:00.000Z');
  });
});

function setup() {
  const clock = fixedClock();
  const connection = createDemoConnection({ now: clock.now });
  const tickets = createDemoTicketSource(harbour, connection);
  /** Seats in the stalls nobody has bought. */
  const freeSeats = async () => {
    const { items } = await tickets.list({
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
  };
  return { tickets, clock, freeSeats };
}
