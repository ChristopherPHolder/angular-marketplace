import { HallPlan } from '@marketplace/toolkit/hall-plan';
import {
  isWithin,
  nextPlace,
  outlineOf,
  placeAt,
  placesBetween,
  placesOnPlan,
} from './places';

const HALL: HallPlan = {
  width: 20,
  depth: 12,
  floors: ['ground', 'balcony'],
  parts: [
    {
      kind: 'rows',
      id: 'A',
      name: 'Stalls',
      at: { x: 10, y: 4 },
      curve: 6,
      rows: [
        { name: '1', seats: 9 },
        { name: '2', seats: 9, marks: [{ seat: 1, mark: 'wheelchair' }] },
      ],
      floor: 'ground',
    },
    {
      kind: 'standing',
      id: 'S',
      name: 'Back',
      at: { x: 10, y: 9 },
      outline: [
        { x: -4, y: -1 },
        { x: 4, y: -1 },
        { x: 4, y: 1 },
        { x: -4, y: 1 },
      ],
      capacity: 80,
      floor: 'balcony',
    },
  ],
  landmarks: [],
};

describe('places on a plan', () => {
  it('leaves out other floors', () => {
    expect(placesOnPlan(HALL, 'balcony').map(({ id }) => id)).toEqual(['S']);
    expect(placesOnPlan(HALL)).toHaveLength(19);
  });

  it('finds the seat under a pointer, from further away when it looks small', () => {
    const places = placesOnPlan(HALL);
    const seat = placeNamed('A/1/5');
    const beside = { x: seat.x, y: seat.y - 0.6 };

    expect(placeAt(places, beside, 80)).toBeUndefined();
    expect(placeAt(places, beside, 15)?.id).toBe('A/1/5');
  });

  it('finds an area wherever it is pressed', () => {
    const places = placesOnPlan(HALL);

    expect(placeAt(places, { x: 6.5, y: 9.8 }, 20)?.id).toBe('S');
    expect(placeAt(places, { x: 5.5, y: 9.8 }, 20)).toBeUndefined();
  });

  it('finds what is in a frame, whichever way it was drawn', () => {
    const one = placeNamed('A/1/4');
    const other = placeNamed('A/1/6');

    expect(
      placesBetween(
        placesOnPlan(HALL),
        { x: other.x + 0.1, y: one.y + 0.2 },
        { x: one.x - 0.1, y: one.y - 0.2 },
      ).map(({ id }) => id),
    ).toEqual(['A/1/4', 'A/1/5', 'A/1/6']);
  });

  it.each([
    { from: 'A/1/5', direction: 'right', to: 'A/1/6' },
    { from: 'A/1/5', direction: 'left', to: 'A/1/4' },
    { from: 'A/1/5', direction: 'down', to: 'A/2/5' },
    { from: 'A/2/5', direction: 'down', to: 'S' },
    { from: 'A/2/1', direction: 'right', to: 'A/2/2' },
  ] as const)(
    'goes $direction from $from to $to',
    ({ from, direction, to }) => {
      expect(
        nextPlace(placesOnPlan(HALL), placeNamed(from), direction)?.id,
      ).toBe(to);
    },
  );

  it('stays at the edge', () => {
    expect(
      nextPlace(placesOnPlan(HALL), placeNamed('A/1/9'), 'up'),
    ).toBeUndefined();
  });

  it('draws a place for a wheelchair with corners', () => {
    expect(outlineOf([placeNamed('A/2/1')])).toMatch(/^M.*L.*L.*L.*Z$/);
    expect(outlineOf([placeNamed('A/2/2')])).toContain('a');
  });

  it('knows the inside of a shape with a bend in it', () => {
    const corner = [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 4 },
      { x: 0, y: 4 },
    ];

    expect(isWithin({ x: 0.5, y: 3 }, corner)).toBe(true);
    expect(isWithin({ x: 3, y: 3 }, corner)).toBe(false);
  });
});

function placeNamed(id: string) {
  const place = placesOnPlan(HALL).find((one) => one.id === id);
  if (!place) throw new Error(`There is no ${id}`);
  return place;
}
