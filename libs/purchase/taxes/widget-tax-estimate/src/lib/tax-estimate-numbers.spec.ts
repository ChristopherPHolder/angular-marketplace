import { workOutTaxEstimate } from './tax-estimate-numbers';

describe(workOutTaxEstimate, () => {
  it('works it out', () => {
    expect(
      workOutTaxEstimate({
        price: 250,
        rate: 19,
      }),
    ).toEqual({
      tax: expect.closeTo(39.92, 1),
      net: expect.closeTo(210.08, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutTaxEstimate({
        price: 250,
        rate: 25,
      }),
    ).toEqual({ tax: expect.closeTo(50, 1), net: expect.closeTo(200, 1) });
  });
});
