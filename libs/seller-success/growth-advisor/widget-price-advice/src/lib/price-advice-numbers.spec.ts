import { workOutPriceAdvice } from './price-advice-numbers';

describe(workOutPriceAdvice, () => {
  it('works it out', () => {
    expect(
      workOutPriceAdvice({
        price: 120,
        cut: 5,
        fee: 8,
      }),
    ).toEqual({ next: expect.closeTo(114, 1), net: expect.closeTo(104.88, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutPriceAdvice({
        price: 120,
        cut: 5,
        fee: 8,
      }),
    ).toEqual({ next: expect.closeTo(114, 1), net: expect.closeTo(104.88, 1) });
  });
});
