import { marketUrl } from './market-url';

describe(marketUrl, () => {
  it('puts the market in front, with or without a slash', () => {
    expect(marketUrl('homes', 'listing/demo:42')).toBe(
      '/homes/listing/demo:42',
    );
    expect(marketUrl('homes', '/search')).toBe('/homes/search');
  });

  it('keeps the query and the fragment', () => {
    expect(marketUrl('homes', 'search?type=house&back=/a//b#map')).toBe(
      '/homes/search?type=house&back=/a//b#map',
    );
  });

  it('starts at the market without a path', () => {
    expect(marketUrl('homes')).toBe('/homes');
  });

  it('never leads out of the market', () => {
    expect(marketUrl('homes', '//evil.invalid')).toBe('/homes/evil.invalid');
    expect(marketUrl('homes', '../cars/./search')).toBe('/homes/cars/search');
  });
});
