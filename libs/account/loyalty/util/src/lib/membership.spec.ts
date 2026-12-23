import { loyaltyProgramOf } from '@marketplace/core/configuration/util';
import { membershipOf, pointsFor } from './membership';

const rules = loyaltyProgramOf({
  loyalty: {
    levels: [
      { name: 'Gold', from: 1000, perks: [], factor: 2 },
      { name: 'Blue', from: 0, perks: [] },
    ],
  },
});

describe(membershipOf, () => {
  it('says how far it is to the next level', () => {
    expect(membershipOf(250, rules)).toMatchObject({
      level: { name: 'Blue' },
      next: { name: 'Gold' },
      missing: 750,
      progress: 0.25,
    });
  });

  it('is at the top once there is nothing above', () => {
    const { level, next, progress } = membershipOf(1000, rules);

    expect([level.name, next, progress]).toEqual(['Gold', undefined, 1]);
  });
});

describe(pointsFor, () => {
  it('gives more on a higher level, and never half a point', () => {
    const [blue, gold] = rules.levels;

    expect(pointsFor(19.9, blue, rules)).toBe(19);
    expect(pointsFor(19.9, gold, rules)).toBe(39);
  });
});
