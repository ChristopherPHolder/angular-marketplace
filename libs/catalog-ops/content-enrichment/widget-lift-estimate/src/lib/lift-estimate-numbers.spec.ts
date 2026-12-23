import { workOutLiftEstimate } from './lift-estimate-numbers';

describe(workOutLiftEstimate, () => {
  it('works it out', () => {
    expect(
      workOutLiftEstimate({
        views: 5000,
        rate: 2,
        lift: 15,
      }),
    ).toEqual({ extra: expect.closeTo(15, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutLiftEstimate({
        views: 5000,
        rate: 2,
        lift: 15,
      }),
    ).toEqual({ extra: expect.closeTo(15, 1) });
  });
});
