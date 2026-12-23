import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { VenueEventDraft } from '@marketplace/entities/venue-event/model';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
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
  it('counts what the tickets say', async () => {
    const { events, tickets } = setup();

    const [event] = await events.find(['demo:5']);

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
  });

  it('counts a ticket that was sold a moment ago', async () => {
    const { events, connection } = setup();
    const { id } = await events.create(draft);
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

    expect(await events.find([id])).toMatchObject([
      { sold: 1, inside: 1, unavailable: ['A/1/1'], revenue: { amount: 30 } },
    ]);
    expect(
      (await events.list({ sort: '-sold', pageSize: 1 })).items,
    ).toMatchObject([{ id }]);
  });

  it('gives back what was held for too long', async () => {
    const { events, clock } = setup();
    const hold = {
      id: 'press',
      name: 'Press',
      reason: 'press' as const,
      places: ['A/1'],
      until: '2026-03-10T12:00:00Z',
    };
    const { id, unavailable } = await events.create({
      ...draft,
      holds: [hold],
    });
    expect(unavailable).toHaveLength(14);

    clock.advance({ days: 1 });

    expect(await events.find([id])).toMatchObject([{ unavailable: [] }]);
  });

  it('never holds a seat somebody bought in the meantime', async () => {
    const { events } = setup();
    const [{ unavailable, holds = [] }] = await events.find(['demo:5']);
    const held = holds.flatMap(({ places }) => places);
    const sold = unavailable.find((place) => !held.includes(place)) ?? '';
    const hold = (place: string) => ({
      id: 'press',
      name: 'Press',
      reason: 'press' as const,
      places: [place],
    });

    await expect(
      events.change('demo:5', { holds: [...holds, hold(sold)] }),
    ).rejects.toMatchObject({
      status: 409,
      message: 'One of these places is sold or in somebody’s basket',
    });
  });

  it('starts as a draft, and only goes on sale with a price', async () => {
    const { events } = setup();
    const { id, status, capacity } = await events.create({
      ...draft,
      zones: [],
    });
    expect({ status, capacity }).toEqual({ status: 'draft', capacity: 0 });

    await expect(
      events.change(id, { status: 'on-sale' }),
    ).rejects.toMatchObject({
      status: 409,
      message: 'No place has a price yet',
    });
    expect(
      await events.change(id, { status: 'on-sale', zones: draft.zones }),
    ).toMatchObject({ status: 'on-sale' });
    await expect(events.change(id, { status: 'draft' })).rejects.toMatchObject({
      status: 409,
    });
  });

  it('stays in its hall once there are tickets for it', async () => {
    const { events } = setup();

    await expect(
      events.change('demo:5', { venueId: 'demo:2' }),
    ).rejects.toMatchObject({
      message: 'There are tickets for the other hall',
    });
  });
});

function setup() {
  const clock = fixedClock();
  const connection = createDemoConnection({ now: clock.now });
  return {
    clock,
    connection,
    events: createDemoVenueEventSource(harbour, connection),
    tickets: connection.market(harbour).world.venues.tickets,
  };
}
