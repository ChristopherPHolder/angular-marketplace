import { howMany } from './how-many';

const WALL = {
  multiplies: ['length', 'height'],
  subtracts: 'windows',
  spare: 'cutting',
};

describe(howMany, () => {
  it('covers a wall without its windows, and with what is lost', () => {
    const answers = { length: 5, height: 3, windows: 5, cutting: 10 };

    const { needed, count, left } = howMany(answers, WALL, 2);

    expect({ needed, count }).toEqual({ needed: 10, count: 6 });
    expect(left).toBeCloseTo(1);
  });

  it('takes no extra one because of how computers count', () => {
    const answers = { length: 1.2, height: 3 };

    expect(howMany(answers, WALL, 0.3).count).toBe(12);
  });

  it('needs none for a wall that is all window', () => {
    const answers = { length: 1, height: 3, windows: 4 };

    expect(howMany(answers, WALL, 2)).toEqual({ needed: 0, count: 0, left: 0 });
  });
});
