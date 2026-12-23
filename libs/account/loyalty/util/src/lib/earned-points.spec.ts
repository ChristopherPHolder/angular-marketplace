import { earnedPoints } from './earned-points';
import { loyaltyProgramOf } from '@marketplace/core/configuration/util';

const rules = loyaltyProgramOf({
  loyalty: {
    levels: [
      { name: 'Blue', from: 0, perks: [] },
      { name: 'Gold', from: 100, perks: [], factor: 2 },
    ],
  },
});
const order = (number: string, day: string, amount: number) => ({
  id: number,
  number,
  placedAt: `${day}T10:00:00Z`,
  subtotal: { amount },
});

describe(earnedPoints, () => {
  it('counts more from the order after somebody went up', () => {
    const { entries } = earnedPoints(
      [
        order('third', '2026-03-01', 10),
        order('first', '2026-01-01', 60),
        order('second', '2026-02-01', 40),
      ],
      rules,
      new Date('2026-03-09'),
    );

    expect(entries.map(({ what, points }) => [what, points])).toEqual([
      ['first', 60],
      ['second', 40],
      ['third', 20],
    ]);
  });

  it('forgets for the level what is longer ago than a year', () => {
    const { entries, lastYear } = earnedPoints(
      [order('old', '2024-06-01', 500), order('new', '2025-08-01', 30)],
      rules,
      new Date('2026-03-09'),
    );

    expect(entries.map(({ points }) => points)).toEqual([500, 30]);
    expect(lastYear).toBe(30);
  });
});
