import { moneyBack, moneyKept, sumsBack } from './money-back';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe('money that came back', () => {
  it('is all of it when nobody said how much', () => {
    const payment = { status: 'refunded', amount: euros(90) } as const;

    expect(moneyBack(payment)).toEqual(euros(90));
    expect(moneyKept(payment)).toEqual(euros(0));
  });

  it('can be a part', () => {
    const payment = {
      status: 'partly-refunded',
      amount: euros(90.1),
      refunded: euros(20),
    } as const;

    expect(moneyBack(payment)).toEqual(euros(20));
    expect(moneyKept(payment)).toEqual(euros(70.1));
  });

  it('is nothing for a payment that stayed', () => {
    expect(moneyBack({ status: 'paid', amount: euros(90) })).toEqual(euros(0));
  });

  it('is added up for each currency', () => {
    expect(
      sumsBack([
        { status: 'refunded', amount: euros(10) },
        { status: 'refunded', amount: { amount: 5, currency: 'USD' } },
        { status: 'partly-refunded', amount: euros(50), refunded: euros(2.5) },
      ]),
    ).toEqual([euros(12.5), { amount: 5, currency: 'USD' }]);
  });
});
