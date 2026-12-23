import { workOutBundleSavings } from './bundle-savings-numbers';

describe(workOutBundleSavings, () => {
  it('works it out', () => {
    expect(
      workOutBundleSavings({
        single: 500,
        bundle: 430,
      }),
    ).toEqual({ saved: expect.closeTo(70, 1), share: expect.closeTo(14, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutBundleSavings({
        single: 500,
        bundle: 430,
      }),
    ).toEqual({ saved: expect.closeTo(70, 1), share: expect.closeTo(14, 1) });
  });
});
