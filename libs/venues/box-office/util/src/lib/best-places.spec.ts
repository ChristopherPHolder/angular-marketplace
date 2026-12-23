import type { HallPlan } from '@marketplace/toolkit/hall-plan';
import { bestPlaces } from './best-places';

const PLAN: HallPlan = {
  width: 20,
  depth: 12,
  parts: [
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 10, y: 6 },
      seatGap: 1,
      rows: [
        { name: '1', seats: 6, marks: [{ seat: 6, mark: 'wheelchair' }] },
        { name: '2', seats: 7 },
      ],
    },
    {
      id: 'S',
      name: 'Standing',
      kind: 'standing',
      at: { x: 10, y: 10 },
      outline: [],
      capacity: 20,
    },
  ],
  landmarks: [
    {
      id: 'stage',
      kind: 'stage',
      at: { x: 10, y: 1 },
      outline: [
        { x: -3, y: -1 },
        { x: 3, y: -1 },
        { x: 3, y: 1 },
        { x: -3, y: 1 },
      ],
    },
  ],
};
const zone = (id: string, ...places: string[]) => ({
  id,
  name: id,
  color: '1',
  price: { amount: 20, currency: 'EUR' },
  places,
});
const EVENT = {
  zones: [zone('front', 'A/1'), zone('back', 'A/2'), zone('floor', 'S')],
  unavailable: [] as readonly string[],
  left: [{ partId: 'S', places: 8 }],
};

describe(bestPlaces, () => {
  it('sits people near the middle of the first row, next to each other', () => {
    expect(bestPlaces(PLAN, EVENT, { people: 1 })).toEqual(['A/1/3']);
    expect(bestPlaces(PLAN, EVENT, { people: 3 })).toEqual([
      'A/1/3',
      'A/1/4',
      'A/1/5',
    ]);
  });

  it('leaves no single seat between two groups', () => {
    const event = { ...EVENT, unavailable: ['A/1/5'] };

    // 2 and 3 are nearer to the middle, but nobody would ever buy 1 and 4 then.
    expect(bestPlaces(PLAN, event, { people: 2 })).toEqual(['A/1/3', 'A/1/4']);
  });

  it('never tears a group apart, not by a sold seat and not by a row', () => {
    const event = { ...EVENT, unavailable: ['A/1/3'] };

    expect(bestPlaces(PLAN, event, { people: 4 })).toEqual([
      'A/2/1',
      'A/2/2',
      'A/2/3',
      'A/2/4',
    ]);
  });

  it('keeps the places for wheelchairs', () => {
    expect(bestPlaces(PLAN, EVENT, { people: 6, zoneId: 'front' })).toEqual([]);
  });

  it('asks for an area once for each person, as long as there is room', () => {
    const wish = { zoneId: 'floor' };

    expect(bestPlaces(PLAN, EVENT, { ...wish, people: 3 })).toEqual([
      'S',
      'S',
      'S',
    ]);
    expect(bestPlaces(PLAN, EVENT, { ...wish, people: 9 })).toEqual([]);
  });
});
