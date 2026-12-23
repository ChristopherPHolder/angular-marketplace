import { workOutRateMovement } from './rate-movement-numbers';

describe(workOutRateMovement, () => {
  it('works it out', () => {
    expect(
      workOutRateMovement({
        price: 100,
        change: 3,
      }),
    ).toEqual({
      next: expect.closeTo(103, 1),
      difference: expect.closeTo(3, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutRateMovement({
        price: 100,
        change: 3,
      }),
    ).toEqual({
      next: expect.closeTo(103, 1),
      difference: expect.closeTo(3, 1),
    });
  });
});
