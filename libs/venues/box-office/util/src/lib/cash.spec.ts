import { changeFor, likelyCash } from './cash';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(likelyCash, () => {
  it('starts with exactly that, and goes on with the next notes', () => {
    const amounts = (total: number) =>
      likelyCash(euros(total)).map(({ amount }) => amount);

    expect(amounts(37.5)).toEqual([37.5, 40, 50, 100]);
    expect(amounts(100)).toEqual([100, 200]);
    expect(amounts(0)).toEqual([]);
  });
});

describe(changeFor, () => {
  it('gives back the rest to the cent', () => {
    expect(changeFor(euros(19.9), 20)).toEqual(euros(0.1));
    expect(changeFor(euros(20), 20)).toEqual(euros(0));
  });

  it('gives nothing when it is not enough', () => {
    expect(changeFor(euros(20), 19.99)).toBeUndefined();
  });
});
