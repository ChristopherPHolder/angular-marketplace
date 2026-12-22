import { readVenueEvent } from './read-venue-event';
import { venueEventWords, selectVenueEvents } from './select-venue-events';
import type { VenueEvent } from './venue-event';

const venueEvent: VenueEvent = {
  id: 'demo:1',
  status: 'draft',
  title: 'Low Tide',
  kind: 'concert',
  venueId: 'demo:1',
  venueName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  ticketsEach: 2,
  resaleLimit: 100,
  zones: [
    {
      id: 'front',
      name: 'Front',
      color: '1',
      price: { amount: 20, currency: 'EUR' },
      places: ['A'],
    },
  ],
  unavailable: ['A/2/1'],
  left: [{ partId: 'S', places: 3 }],
  capacity: 60,
  sold: 10,
};

describe(readVenueEvent, () => {
  it('reads what we send, and nothing else', () => {
    expect(readVenueEvent({ ...venueEvent, surprise: true })).toEqual(
      venueEvent,
    );
  });

  it('refuses it without title', () => {
    expect(readVenueEvent({ ...venueEvent, title: undefined })).toBeUndefined();
    expect(
      readVenueEvent({ ...venueEvent, status: 'made-up' }),
    ).toBeUndefined();
    expect(readVenueEvent('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readVenueEvent({ ...venueEvent, subtitle: Symbol() })).toEqual(
      venueEvent,
    );
  });
});

describe(selectVenueEvents, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...venueEvent, id: `demo:${id}` }));
    const all = [venueEvent, ...others];

    expect(venueEventWords(venueEvent)).toContain('Low Tide');
    expect(
      selectVenueEvents(all, { text: 'low', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectVenueEvents(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectVenueEvents(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
