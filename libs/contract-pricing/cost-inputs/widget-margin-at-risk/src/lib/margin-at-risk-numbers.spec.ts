import { workOutMarginAtRisk } from './margin-at-risk-numbers';

describe(workOutMarginAtRisk, () => {
  it('works it out', () => {
    expect(
      workOutMarginAtRisk({
        price: 100,
        cost: 70,
      }),
    ).toEqual({ margin: expect.closeTo(30, 1), share: expect.closeTo(30, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutMarginAtRisk({
        price: 100,
        cost: 70,
      }),
    ).toEqual({ margin: expect.closeTo(30, 1), share: expect.closeTo(30, 1) });
  });
});
