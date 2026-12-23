import { fromPointValues, toPointValues } from './point-values';

const RULES = {
  pointsPerUnit: 2,
  validMonths: 12,
  levels: [
    { name: 'Blue', from: 0, perks: ['Points', 'A card'] },
    { name: 'Gold', from: 500, perks: [], factor: 2 },
  ],
  rewards: [{ id: 'mug', name: 'A mug', points: 200, kind: 'gift' }],
} as const;

describe(fromPointValues, () => {
  it('gets back what the form was filled with', () => {
    expect(fromPointValues(toPointValues(RULES))).toEqual(RULES);
  });

  it('always has a level for everybody', () => {
    const { levels } = fromPointValues({
      levels: [
        { name: 'Gold', from: 900, perks: '' },
        { name: 'Silver', from: 100, perks: '' },
      ],
    });

    expect(levels?.map(({ name, from }) => [name, from])).toEqual([
      ['Silver', 0],
      ['Gold', 900],
    ]);
  });

  it('names a new reward by what it is called', () => {
    const { rewards } = fromPointValues({
      rewards: [{ name: 'A mug, signed!', points: 0, kind: 'gift' }],
    });

    expect(rewards).toEqual([
      { id: 'a-mug-signed', name: 'A mug, signed!', points: 1, kind: 'gift' },
    ]);
  });
});
