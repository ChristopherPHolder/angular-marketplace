import type { VenueEvent } from './venue-event';
import {
  activeHolds,
  canVenueEventBecome,
  cheapestPrice,
  isOnSale,
  isVenueEventOpen,
  nextVenueEventStatuses,
  placesLeft,
  venueEventProblem,
  zoneAt,
} from './venue-event-rules';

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
const create = (changes: Partial<VenueEvent> = {}): VenueEvent => ({
  ...venueEvent,
  ...changes,
});

describe('the rules of an event', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextVenueEventStatuses(one)).toEqual([
      'announced',
      'on-sale',
      'cancelled',
    ]);
    expect(canVenueEventBecome(one, 'announced')).toBe(true);
    expect(canVenueEventBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isVenueEventOpen(create({ status: 'draft' }))).toBe(true);
    expect(isVenueEventOpen(create({ status: 'over' }))).toBe(false);
  });

  const zone = (id: string, amount: number, places: readonly string[]) => ({
    id,
    name: id,
    color: '1',
    price: { amount, currency: 'EUR' },
    places,
  });

  it('takes the price of the seat before that of the row', () => {
    const event = create({
      zones: [
        zone('back', 20, ['A']),
        zone('front', 40, ['A/1']),
        zone('none', 5, []),
      ],
    });

    expect(zoneAt(event, 'A/1/3')?.id).toBe('front');
    expect(zoneAt(event, 'A/2/3')?.id).toBe('back');
    expect(zoneAt(event, 'B/1/1')).toBeUndefined();
    expect(cheapestPrice(event)?.amount).toBe(20);
  });

  it('forgets a hold once it has ended', () => {
    const hold = {
      id: 'press',
      name: 'Press',
      reason: 'press' as const,
      places: ['A/1'],
    };
    const event = create({
      holds: [hold, { ...hold, id: 'late', until: '2026-03-09T12:00:00Z' }],
    });

    expect(activeHolds(event, new Date('2026-03-09T11:00:00Z'))).toHaveLength(
      2,
    );
    expect(
      activeHolds(event, new Date('2026-03-09T13:00:00Z')).map(({ id }) => id),
    ).toEqual(['press']);
  });

  it('is only sold with a price, and until it is over', () => {
    const times = {
      startsAt: '2026-03-09T12:00:00Z',
      endsAt: '2026-03-09T14:00:00Z',
    };
    const event = create({
      ...times,
      status: 'on-sale',
      zones: [zone('all', 20, ['A'])],
    });

    expect(venueEventProblem(event)).toBeUndefined();
    expect(venueEventProblem({ ...event, zones: [] })).toBe(
      'No place has a price yet',
    );
    expect(venueEventProblem({ ...event, endsAt: times.startsAt })).toBe(
      'It ends before it starts',
    );
    expect(isOnSale(event, new Date('2026-03-09T13:00:00Z'))).toBe(true);
    expect(isOnSale(event, new Date('2026-03-09T15:00:00Z'))).toBe(false);
    expect(placesLeft({ capacity: 10, sold: 12 })).toBe(0);
  });
});
