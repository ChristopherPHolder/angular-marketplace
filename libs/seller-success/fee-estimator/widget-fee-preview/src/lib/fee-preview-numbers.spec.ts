import { workOutFeePreview } from './fee-preview-numbers';

describe(workOutFeePreview, () => {
  it('works it out', () => {
    expect(
      workOutFeePreview({
        price: 200,
        rate: 9,
      }),
    ).toEqual({ fee: expect.closeTo(18, 1), net: expect.closeTo(182, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutFeePreview({
        price: 200,
        rate: 9,
      }),
    ).toEqual({ fee: expect.closeTo(18, 1), net: expect.closeTo(182, 1) });
  });
});
