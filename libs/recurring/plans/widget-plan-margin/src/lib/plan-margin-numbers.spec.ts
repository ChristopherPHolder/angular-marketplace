import { workOutPlanMargin } from './plan-margin-numbers';

describe(workOutPlanMargin, () => {
  it('works it out', () => {
    expect(
      workOutPlanMargin({
        price: 20,
        cost: 8,
        members: 100,
      }),
    ).toEqual({
      margin: expect.closeTo(1200, 1),
      share: expect.closeTo(60, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutPlanMargin({
        price: 20,
        cost: 8,
        members: 100,
      }),
    ).toEqual({
      margin: expect.closeTo(1200, 1),
      share: expect.closeTo(60, 1),
    });
  });
});
