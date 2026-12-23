import { workOutTradeInValue } from './trade-in-value-numbers';

describe(workOutTradeInValue, () => {
  it('works it out', () => {
    expect(
      workOutTradeInValue({
        price: 400,
        years: 2,
        condition: 80,
      }),
    ).toEqual({
      value: expect.closeTo(163.84, 1),
      lost: expect.closeTo(236.16, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutTradeInValue({
        price: 400,
        years: 5,
        condition: 80,
      }),
    ).toEqual({
      value: expect.closeTo(83.89, 1),
      lost: expect.closeTo(316.11, 1),
    });
  });
});
