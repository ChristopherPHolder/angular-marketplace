import { workOutResponseTime } from './response-time-numbers';

describe(workOutResponseTime, () => {
  it('works it out', () => {
    expect(
      workOutResponseTime({
        hours: 12,
        messages: 30,
      }),
    ).toEqual({ total: expect.closeTo(360, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutResponseTime({
        hours: 12,
        messages: 30,
      }),
    ).toEqual({ total: expect.closeTo(360, 1) });
  });
});
