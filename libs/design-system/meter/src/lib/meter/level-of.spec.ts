import { levelOf } from './level-of';

describe(levelOf, () => {
  const stock = { min: 0, max: 100, low: 20, high: 60, optimum: 100 };

  it.each([
    [10, 'poor'],
    [40, 'fair'],
    [80, 'good'],
  ])('judges %d by its distance from the best', (value, level) => {
    expect(levelOf(value, stock)).toBe(level);
  });

  it('can prefer little', () => {
    expect(levelOf(10, { ...stock, optimum: 0 })).toBe('good');
    expect(levelOf(80, { ...stock, optimum: 0 })).toBe('poor');
  });

  it("doesn't judge without a best value", () => {
    expect(levelOf(10, { min: 0, max: 100 })).toBe('plain');
  });
});
