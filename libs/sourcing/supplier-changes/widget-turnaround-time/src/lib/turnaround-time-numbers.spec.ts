import { workOutTurnaroundTime } from './turnaround-time-numbers';

describe(workOutTurnaroundTime, () => {
  it('works it out', () => {
    expect(
      workOutTurnaroundTime({
        waiting: 20,
        perDay: 5,
      }),
    ).toEqual({ days: expect.closeTo(4, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutTurnaroundTime({
        waiting: 20,
        perDay: 5,
      }),
    ).toEqual({ days: expect.closeTo(4, 1) });
  });
});
