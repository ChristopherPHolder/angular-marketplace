import {
  boundsOfPart,
  capacityOf,
  placeName,
  placesIn,
  placesOf,
  seatNumbers,
  sightOf,
} from './hall-places';
import type { HallPlan, RowsPart } from './hall-plan';
import { hallProblems } from './hall-problems';
import {
  groupFinder,
  hasPlace,
  moveToGroup,
  placesBehind,
} from './place-groups';
import { readHallPlan } from './read-hall-plan';

const stalls: RowsPart = {
  id: 'A',
  name: 'Stalls',
  kind: 'rows',
  at: { x: 10, y: 6 },
  seatGap: 1,
  rowGap: 1,
  rows: [
    { name: '1', seats: 4, marks: [{ seat: 2, mark: 'blocked' }] },
    { name: '2', seats: 5 },
  ],
};
const hall: HallPlan = {
  width: 20,
  depth: 16,
  parts: [
    stalls,
    {
      id: 'T1',
      name: 'Table 1',
      kind: 'table',
      shape: 'round',
      seats: 4,
      at: { x: 3, y: 12 },
    },
    {
      id: 'S',
      name: 'Standing',
      kind: 'standing',
      at: { x: 14, y: 13 },
      outline: [
        { x: -3, y: -1 },
        { x: 3, y: -1 },
        { x: 3, y: 1 },
        { x: -3, y: 1 },
      ],
      capacity: 50,
    },
  ],
  landmarks: [
    {
      id: 'stage',
      kind: 'stage',
      at: { x: 10, y: 2 },
      outline: [
        { x: -4, y: -1 },
        { x: 4, y: -1 },
        { x: 4, y: 1 },
        { x: -4, y: 1 },
      ],
    },
  ],
};

describe(placesOf, () => {
  it('puts every seat where it is, and names it for good', () => {
    const places = placesOf(hall);

    expect(places).toHaveLength(13);
    expect(places[0]).toMatchObject({ id: 'A/1/1', x: 8.5, y: 6 });
    expect(places[1]).toMatchObject({ id: 'A/1/2', mark: 'blocked' });
    expect(places.at(-1)?.id).toBe('T1/4');
    const moved = placesIn({ ...stalls, at: { x: 2, y: 2 }, angle: 90 });
    expect(moved.map(({ id }) => id)).toEqual(
      placesIn(stalls).map(({ id }) => id),
    );
  });

  it('turns a part around its middle', () => {
    const [first] = placesIn({ ...stalls, angle: 90 });

    expect(first.x).toBeCloseTo(10);
    expect(first.y).toBeCloseTo(4.5);
    expect(first.angle).toBe(90);
  });

  it('bends rows around the stage, with everybody as close to their neighbor as before', () => {
    const [left, second, , right] = placesIn({ ...stalls, curve: 8 });

    expect(left.y).toBeLessThan(second.y);
    expect(left.y).toBeCloseTo(right.y);
    // Whoever sits on the left looks to the right.
    expect(left.angle).toBeGreaterThan(0);
    expect(Math.hypot(left.x - second.x, left.y - second.y)).toBeCloseTo(1, 1);
  });

  it('leaves room for an aisle', () => {
    const [, second, third] = placesIn({
      ...stalls,
      rows: [{ name: '1', seats: 4, aisles: [2] }],
    });

    expect(third.x - second.x).toBeCloseTo(2.1);
  });
});

describe(seatNumbers, () => {
  it('counts odd numbers, and from the right', () => {
    expect(seatNumbers({ name: '1', seats: 3, step: 2 })).toEqual([1, 3, 5]);
    expect(seatNumbers({ name: '1', seats: 3, first: 11, step: -1 })).toEqual([
      13, 12, 11,
    ]);
  });
});

describe('a hall', () => {
  it('has room for everybody who can sit or stand', () => {
    expect(capacityOf(hall)).toBe(8 + 4 + 50);
  });

  it('knows what to write on a ticket', () => {
    expect(placeName(hall, 'A/2/5')).toEqual({
      part: 'Stalls',
      row: '2',
      seat: 5,
    });
    expect(placeName(hall, 'T1/3')).toEqual({ part: 'Table 1', seat: 3 });
    expect(placeName(hall, 'S/31')).toEqual({ part: 'Standing' });
    expect(placeName(hall, 'A/2/9')).toBeUndefined();
    expect(placeName(hall, 'X/1/1')).toBeUndefined();
  });

  it('knows how well one sees the stage', () => {
    expect(sightOf(hall, { x: 10, y: 12 })).toEqual({ distance: 10, angle: 0 });
    expect(sightOf(hall, { x: 20, y: 12 })?.angle).toBeCloseTo(45);
    expect(sightOf({ ...hall, landmarks: [] }, { x: 1, y: 1 })).toBeUndefined();
  });

  it('knows how much room a part takes', () => {
    expect(boundsOfPart(hall.parts[2])).toEqual({
      x: 11,
      y: 12,
      width: 6,
      height: 2,
    });
  });
});

describe(moveToGroup, () => {
  const zones = [
    { id: 'near', places: ['A'] },
    { id: 'far', places: ['T1', 'S'] },
  ];

  it('lets the most exact entry win', () => {
    const zoneOf = groupFinder([
      ...zones,
      { id: 'best', places: ['A/1', 'S/3'] },
    ]);

    expect(zoneOf('A/1/3')?.id).toBe('best');
    expect(zoneOf('A/2/3')?.id).toBe('near');
    expect(zoneOf('S/4')?.id).toBe('far');
    expect(zoneOf('X/4')).toBeUndefined();
    expect(hasPlace(['A/1'], 'A/1/2')).toBe(true);
    expect(hasPlace(['A/1'], 'A/11/2')).toBe(false);
  });

  it('writes down whole rows and parts as one', () => {
    const row = moveToGroup(hall, zones, 'far', [
      'A/1/1',
      'A/1/2',
      'A/1/3',
      'A/1/4',
    ]);
    expect(row).toEqual([
      { id: 'near', places: ['A/2'] },
      { id: 'far', places: ['A/1', 'T1', 'S'] },
    ]);

    expect(moveToGroup(hall, row, 'near', ['A/1'])).toEqual(zones);
  });

  it('takes places out of every group', () => {
    const [near] = moveToGroup(hall, zones, undefined, ['A/1/2', 'A/2']);

    expect(near.places).toEqual(['A/1/1', 'A/1/3', 'A/1/4']);
    expect(placesBehind(hall, ['A/2', 'S'])).toHaveLength(6);
  });
});

describe(hallProblems, () => {
  it('has nothing to say about a good plan', () => {
    expect(hallProblems(hall)).toEqual([]);
  });

  it('notices what would go wrong', () => {
    const twin: RowsPart = {
      ...stalls,
      id: 'B',
      at: { x: 10.1, y: 6 },
      rows: [
        { name: '1', seats: 3, marks: [{ seat: 1, mark: 'wheelchair' }] },
        { name: '1', seats: 3 },
      ],
    };
    const problems = hallProblems({
      ...hall,
      depth: 13,
      parts: [...hall.parts, twin],
      landmarks: [],
    });

    expect(problems).toEqual([
      { kind: 'same-row', partId: 'B', row: '1', isSerious: true },
      { kind: 'outside', partId: 'S', isSerious: false },
      { kind: 'too-close', partId: 'B', otherId: 'A', isSerious: false },
      { kind: 'wheelchair-alone', partId: 'B', row: '1', isSerious: false },
      { kind: 'no-stage', isSerious: false },
    ]);
  });
});

describe(readHallPlan, () => {
  it('reads back what was sent', () => {
    expect(readHallPlan(JSON.parse(JSON.stringify(hall)))).toEqual(hall);
  });

  it('leaves out parts that make no sense', () => {
    const plan = readHallPlan({
      ...hall,
      parts: [
        ...hall.parts,
        { ...stalls, id: 'A/B' },
        { ...stalls, id: 'C', at: undefined },
        { ...stalls, id: 'D', rows: [{ name: '1', seats: 1e9 }] },
      ],
    });

    expect(plan?.parts.map(({ id }) => id)).toEqual(['A', 'T1', 'S', 'D']);
    expect(plan?.parts[3]).toMatchObject({ rows: [] });
  });

  it('refuses what is no plan', () => {
    expect(readHallPlan('a hall')).toBeUndefined();
    expect(readHallPlan({ width: 0, depth: 10, parts: [] })).toBeUndefined();
  });
});
