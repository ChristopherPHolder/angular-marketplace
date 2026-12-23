import { pursesOf } from './purses';

describe('pursesOf', () => {
  const buyers = Array.from({ length: 12 }, (_, index) => `buyer-${index}`);

  it('gives three buyers the same card and everybody else their own', () => {
    const purses = buyers.map(pursesOf([...buyers, ...buyers]));

    const stolen = purses.filter(({ isStolen }) => isStolen);
    expect(stolen).toHaveLength(3);
    expect(new Set(purses.map(({ digits }) => digits)).size).toBe(10);
  });
});
