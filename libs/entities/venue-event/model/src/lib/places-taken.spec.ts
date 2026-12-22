import type { HallPlan } from '@marketplace/toolkit/hall-plan';
import { choosePlaces, isPlaceTaken, placesTaken } from './places-taken';
import type { PriceZone } from './venue-event';

const now = new Date('2026-03-09T12:00:00Z');
const plan: HallPlan = {
  width: 10,
  depth: 10,
  parts: [
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 5, y: 5 },
      rows: [{ name: '1', seats: 4, marks: [{ seat: 4, mark: 'blocked' }] }],
    },
    {
      id: 'S',
      name: 'Standing',
      kind: 'standing',
      at: { x: 5, y: 8 },
      outline: [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
      ],
      capacity: 3,
    },
  ],
  landmarks: [],
};
const zone = (id: string, ...places: string[]): PriceZone => ({
  id,
  name: id,
  color: '1',
  price: { amount: 20, currency: 'EUR' },
  places,
});
const press = {
  id: 'press',
  name: 'Press',
  reason: 'press' as const,
  places: ['A/1/2'],
};
const event = { zones: [zone('all', 'A', 'S')], holds: [press] };
const valid = (placeId: string) => ({ placeId, status: 'valid' });

describe(isPlaceTaken, () => {
  it('gives a place back once nobody paid in time', () => {
    const hold = {
      placeId: 'A/1/1',
      status: 'reserved',
      reservedUntil: '2026-03-09T12:10:00Z',
    };

    expect(isPlaceTaken(hold, new Date('2026-03-09T12:09:00Z'))).toBe(true);
    expect(isPlaceTaken(hold, new Date('2026-03-09T12:10:00Z'))).toBe(false);
    expect(isPlaceTaken({ ...hold, reservedUntil: undefined }, now)).toBe(
      false,
    );
    expect(isPlaceTaken(valid('A/1/1'), now)).toBe(true);
    expect(isPlaceTaken({ placeId: 'A/1/1', status: 'cancelled' }, now)).toBe(
      false,
    );
  });
});

describe(placesTaken, () => {
  it('says what is left, and not why the rest is gone', () => {
    expect(
      placesTaken(plan, event, [valid('A/1/1'), valid('S/1')], now),
    ).toEqual({
      unavailable: ['A/1/1', 'A/1/2'],
      left: [{ partId: 'S', places: 2 }],
      capacity: 6,
    });
  });

  it('only counts places with a price', () => {
    const { capacity, left } = placesTaken(
      plan,
      { zones: [zone('all', 'A')] },
      [],
      now,
    );

    expect(capacity).toBe(3);
    expect(left).toEqual([]);
  });
});

describe(choosePlaces, () => {
  it('gives everybody who stands a number of their own', () => {
    expect(
      choosePlaces(plan, event, [valid('S/2')], ['S', 'S', 'S'], now),
    ).toEqual({
      placeIds: ['S/1', 'S/3'],
      gone: ['S'],
    });
  });

  it('refuses what is sold, held, blocked, not there or asked for twice', () => {
    const wanted = ['A/1/1', 'A/1/2', 'A/1/3', 'A/1/3', 'A/1/4', 'A/9/9', 'A'];

    expect(choosePlaces(plan, event, [valid('A/1/1')], wanted, now)).toEqual({
      placeIds: ['A/1/3'],
      gone: ['A/1/1', 'A/1/2', 'A/1/3', 'A/1/4', 'A/9/9', 'A'],
    });
  });

  it('sells a held place to those it was held for', () => {
    expect(
      choosePlaces(plan, event, [], ['A/1/2'], now, ['press']).placeIds,
    ).toEqual(['A/1/2']);
  });
});
