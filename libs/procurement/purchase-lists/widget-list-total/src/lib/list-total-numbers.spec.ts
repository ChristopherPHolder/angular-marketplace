import { workOutListTotal } from './list-total-numbers';

describe(workOutListTotal, () => {
  it('works it out', () => {
    expect(
      workOutListTotal({
        items: 12,
        price: 24,
      }),
    ).toEqual({ total: expect.closeTo(288, 1), tax: expect.closeTo(45.98, 1) });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutListTotal({
        items: 12,
        price: 24,
      }),
    ).toEqual({ total: expect.closeTo(288, 1), tax: expect.closeTo(45.98, 1) });
  });
});
