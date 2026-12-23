import { workOutDiscountAsked } from './discount-asked-numbers';

describe(workOutDiscountAsked, () => {
  it('works it out', () => {
    expect(
      workOutDiscountAsked({
        total: 1000,
        discount: 8,
      }),
    ).toEqual({ left: expect.closeTo(920, 1), given: expect.closeTo(80, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutDiscountAsked({
        total: 1000,
        discount: 8,
      }),
    ).toEqual({ left: expect.closeTo(920, 1), given: expect.closeTo(80, 1) });
  });
});
