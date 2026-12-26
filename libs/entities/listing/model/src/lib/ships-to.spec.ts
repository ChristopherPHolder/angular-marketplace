import { regionsIn, toggleRegion, withRegions } from './ships-to';

describe(toggleRegion, () => {
  it('goes from near to far, whatever was chosen first', () => {
    const regions = toggleRegion(toggleRegion([], 'world'), 'home');

    expect(regions.map(({ region }) => region)).toEqual(['home', 'world']);
    expect(toggleRegion(regions, 'home')).toHaveLength(1);
  });
});

describe(withRegions, () => {
  it('comes back the same, with a price of its own', () => {
    const terms = [
      { region: 'home', shipping: 0, fromDays: 1, toDays: 3 },
      { region: 'world', shipping: 30, fromDays: 6, toDays: 14, amount: 95 },
    ];

    expect(regionsIn(withRegions({ size: 'M' }, terms))).toEqual(terms);
    expect(withRegions({ 'ships-to': ['home | 1 | 1 | 1'] }, [])).toEqual({});
  });

  it('makes sense of a row somebody wrote by hand', () => {
    expect(regionsIn({ 'ships-to': ['home', ' | 3'] })).toEqual([
      { region: 'home', shipping: 0, fromDays: 1, toDays: 5 },
    ]);
  });
});
