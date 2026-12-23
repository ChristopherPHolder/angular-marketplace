import { workOutResaleValue } from './resale-value-numbers';

describe(workOutResaleValue, () => {
  it('works it out', () => {
    expect(
      workOutResaleValue({
        price: 600,
        share: 55,
        parts: 40,
        hours: 1.5,
        rate: 45,
      }),
    ).toEqual({
      left: expect.closeTo(222.5, 1),
      value: expect.closeTo(330, 1),
      cost: expect.closeTo(107.5, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutResaleValue({
        price: 600,
        share: 70,
        parts: 40,
        hours: 1.5,
        rate: 45,
      }),
    ).toEqual({
      left: expect.closeTo(312.5, 1),
      value: expect.closeTo(420, 1),
      cost: expect.closeTo(107.5, 1),
    });
  });
});
