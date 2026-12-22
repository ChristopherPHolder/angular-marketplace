import { savedOn } from './saved-on';

describe(savedOn, () => {
  const price = (amount: number) => ({ amount, currency: 'EUR' });

  it.each([
    [75, 100, 25],
    [100, 100, 0],
    [120, 100, 0],
  ])('%i after %i saves %i percent', (now, before, saved) => {
    expect(savedOn({ price: price(now), previousPrice: price(before) })).toBe(
      saved,
    );
  });

  it('is nothing when it always cost the same', () => {
    expect(savedOn({ price: price(75) })).toBe(0);
  });
});
