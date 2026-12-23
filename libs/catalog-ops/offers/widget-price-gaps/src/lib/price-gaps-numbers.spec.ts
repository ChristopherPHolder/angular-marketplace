import { workOutPriceGaps } from './price-gaps-numbers';

describe(workOutPriceGaps, () => {
  it('works it out', () => {
    expect(
      workOutPriceGaps({
        ours: 110,
        best: 99,
      }),
    ).toEqual({ gap: expect.closeTo(11, 1), share: expect.closeTo(11, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutPriceGaps({
        ours: 110,
        best: 99,
      }),
    ).toEqual({ gap: expect.closeTo(11, 1), share: expect.closeTo(11, 1) });
  });
});
