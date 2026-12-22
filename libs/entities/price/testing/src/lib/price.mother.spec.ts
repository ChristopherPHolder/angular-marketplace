import { readPrice } from '@marketplace/entities/price/model';
import { priceMother } from './price.mother';

describe('priceMother', () => {
  it('makes complete ones that differ', () => {
    const all = priceMother.list(5);

    expect(all.map(readPrice)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(5);
    expect(all[0]).not.toEqual({ ...all[1], id: all[0].id });
  });

  it('is the same every time, except for what is asked', () => {
    expect(priceMother.build()).toEqual(priceMother.build());
    expect(priceMother.build({ id: 'demo:9' })).toEqual({
      ...priceMother.build(),
      id: 'demo:9',
    });
  });

  it('gives a whole list the same change', () => {
    expect(
      priceMother
        .list(2, { taxIncluded: false })
        .map(({ taxIncluded }) => taxIncluded),
    ).toEqual([false, false]);
  });
});
