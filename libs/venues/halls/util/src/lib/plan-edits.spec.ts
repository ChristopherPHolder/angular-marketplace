import {
  EMPTY_HALL,
  HallPlan,
  capacityOf,
  hallProblems,
  placesOf,
} from '@marketplace/toolkit/hall-plan';
import {
  addCorner,
  addThing,
  alignThings,
  areaOf,
  boundsOfThing,
  duplicateThings,
  markPlaces,
  mirrorThings,
  missingPlaces,
  moveThings,
  removeThings,
  setFloors,
  spreadThings,
  thingsOf,
} from './plan-edits';
import { numbersOf } from './plan-numbers';
import { PLAN_TEMPLATES } from './plan-templates';

describe('editing a plan', () => {
  it('gives everything a name of its own', () => {
    const plan = planWith('rows', 'rows', 'table', 'standing', 'bar', 'bar');

    expect(thingsOf(plan).map(({ id }) => id)).toEqual([
      'bar',
      'bar-2',
      'A',
      'B',
      'T1',
      'S1',
    ]);
  });

  it('loses nothing when a floor goes', () => {
    const { plan } = addThing(planWith('table'), 'table', { x: 9, y: 9 });
    const upstairs = setFloors(
      {
        ...plan,
        parts: plan.parts.map((part, index) => ({
          ...part,
          floor: ['Ground', 'Balcony'][index],
        })),
      },
      ['Ground', 'Balcony'],
    );

    expect(
      setFloors(upstairs, ['Ground']).parts.map(({ floor }) => floor),
    ).toEqual(['Ground', 'Ground']);
    expect(setFloors(upstairs, []).floors).toBeUndefined();
  });

  it('knows how large an area of any shape is', () => {
    expect(
      areaOf([
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 4, y: 2 },
        { x: 2, y: 2 },
        { x: 2, y: 4 },
        { x: 0, y: 4 },
      ]),
    ).toBe(12);
  });

  it('moves things together, and none of them out of the hall', () => {
    const plan = addThing(planWith('table'), 'table', { x: 25, y: 5 }).plan;

    const moved = moveThings(plan, new Set(['T1', 'T2']), { x: 9, y: 1 });

    expect(moved.parts.map(({ at }) => at)).toEqual([
      { x: 15, y: 6 },
      { x: 30, y: 6 },
    ]);
  });

  it('copies something beside itself', () => {
    const { plan, ids } = duplicateThings(planWith('table'), new Set(['T1']));

    expect([...ids]).toEqual(['T2']);
    expect(plan.parts[1]).toMatchObject({ name: 'T2', at: { x: 11, y: 6 } });
  });

  it('counts from the aisle on both sides of a mirrored hall', () => {
    const { plan } = mirrorThings(planWith('rows'), new Set(['A']));

    const front = (id: string) =>
      placesOf(plan)
        .filter(({ partId, row }) => partId === id && row === '1')
        .sort((a, b) => a.x - b.x)
        .map(({ seat }) => seat);
    expect(front('A').slice(0, 3)).toEqual([1, 2, 3]);
    expect(front('B').slice(0, 3)).toEqual([10, 9, 8]);
    expect(plan.parts[1].at).toEqual({ x: 20, y: 5 });
  });

  it('puts things in one line by their edges, not by their middle', () => {
    const plan = addThing(planWith('table'), 'long-table', { x: 20, y: 9 });
    const ids = new Set(['T1', 'T2']);

    const tops = alignThings(plan.plan, ids, 'top').parts.map(
      (part) => boundsOfThing(part).y,
    );

    expect(tops[0]).toBeCloseTo(tops[1], 1);
  });

  it('leaves the same room between all of them', () => {
    const two = addThing(planWith('table'), 'table', { x: 12, y: 5 }).plan;
    const three = addThing(two, 'table', { x: 20, y: 5 }).plan;

    const spread = spreadThings(three, new Set(['T1', 'T2', 'T3']), 'across');

    expect(spread.parts.map(({ at }) => at.x)).toEqual([10, 15, 20]);
  });

  it('marks seats, and takes the mark away again', () => {
    const plan = planWith('rows', 'table');
    const marked = markPlaces(plan, ['A/1/3', 'A/1/4', 'T1/2'], 'blocked');

    expect(capacityOf(marked)).toBe(capacityOf(plan) - 3);
    expect(numbersOf(marked).marks.blocked).toBe(3);
    expect(capacityOf(markPlaces(marked, ['A/1/3', 'T1/2'], undefined))).toBe(
      capacityOf(plan) - 1,
    );
  });

  it('knows which sold places would be gone', () => {
    const plan = planWith('rows', 'standing');
    const smaller = markPlaces(
      removeThings(plan, new Set(['B'])),
      ['A/2/1'],
      'blocked',
    );

    expect(
      missingPlaces(smaller, ['A/1/1', 'A/2/1', 'B/1/1', 'S1/40']),
    ).toEqual(['A/2/1', 'B/1/1']);
  });

  it('adds a corner between two others', () => {
    expect(
      addCorner(
        [
          { x: 0, y: 0 },
          { x: 4, y: 0 },
          { x: 0, y: 4 },
        ],
        2,
      ).at(-1),
    ).toEqual({ x: 0, y: 2 });
  });
});

describe('templates', () => {
  it.each(PLAN_TEMPLATES)('$label can be sold as it is', ({ plan }) => {
    expect(hallProblems(plan).filter(({ isSerious }) => isSerious)).toEqual([]);
  });

  it('seat as many as they promise', () => {
    expect(
      PLAN_TEMPLATES.map(({ id, plan }) => `${id} ${capacityOf(plan)}`),
    ).toEqual([
      'theatre 466',
      'club 304',
      'banquet 160',
      'conference 336',
      'empty 0',
    ]);
  });
});

function planWith(
  ...kinds: readonly Parameters<typeof addThing>[1][]
): HallPlan {
  return kinds.reduce(
    (plan, kind) => addThing(plan, kind, { x: 10, y: 5 }).plan,
    EMPTY_HALL,
  );
}
