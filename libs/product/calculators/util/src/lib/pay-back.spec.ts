import { payBack } from './pay-back';

describe(payBack, () => {
  it('knows the moment between two years', () => {
    expect(payBack({ once: 1000, yearly: 400, years: 4 })).toEqual({
      balance: [-1000, -600, -200, 200, 600],
      after: 2.5,
    });
  });

  it('takes longer when it earns less every year', () => {
    const { balance, after } = payBack({
      once: 1000,
      yearly: 500,
      years: 3,
      lessEachYear: 10,
    });

    expect(balance.map(Math.round)).toEqual([-1000, -500, -50, 355]);
    expect(after).toBeCloseTo(2.12);
  });

  it.each([
    ['earns too little', 100],
    ['earns nothing', 0],
    ['costs more than it earns', -50],
  ])('says nothing about when for something that %s', (_, yearly) => {
    expect(payBack({ once: 1000, yearly, years: 3 }).after).toBeUndefined();
  });
});
