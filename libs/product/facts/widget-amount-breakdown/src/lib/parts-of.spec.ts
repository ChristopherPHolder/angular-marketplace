import { arrange, sharesOf } from './parts-of';

describe(sharesOf, () => {
  it('turns amounts into shares', () => {
    expect(
      sharesOf([
        { name: 'Material', value: 30 },
        { name: 'Work', value: 90 },
      ]),
    ).toEqual([
      { name: 'Material', value: 30, share: 25 },
      { name: 'Work', value: 90, share: 75 },
    ]);
  });

  it('has none of nothing', () => {
    expect(sharesOf([{ name: 'Material', value: 0 }])).toEqual([]);
  });
});

describe(arrange, () => {
  it('puts the small ones together, behind the largest', () => {
    const parts = arrange(
      [
        { name: 'Silk', share: 1 },
        { name: 'Wool', share: 97 },
        { name: 'Gold', share: 2 },
      ],
      3,
    );

    expect(parts).toMatchObject([
      { name: 'Wool' },
      { name: 'Others', share: 3, parts: [{ name: 'Gold' }, { name: 'Silk' }] },
    ]);
  });

  it('leaves a single small one alone', () => {
    const parts = arrange(
      [
        { name: 'Cotton', share: 98 },
        { name: 'Elastane', share: 2 },
      ],
      3,
    );

    expect(parts.map(({ name }) => name)).toEqual(['Cotton', 'Elastane']);
  });

  it('says how much nobody named', () => {
    expect(arrange([{ name: 'Copper', share: 90 }], 3)).toEqual([
      { name: 'Copper', share: 90 },
      { name: 'Not named', share: 10 },
    ]);
  });
});
