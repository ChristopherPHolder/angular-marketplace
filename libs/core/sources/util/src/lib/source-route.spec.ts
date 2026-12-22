import { SourceRoute, chooseSource } from './source-route';

const ROUTES: readonly SourceRoute[] = [
  { for: { category: 'new-cars', country: 'ES' }, use: 'commerce-platform' },
  { for: { category: 'new-cars' }, use: 'dealer-feed' },
  { use: 'demo' },
];

describe(chooseSource, () => {
  it('takes the first route that fits completely', () => {
    expect(chooseSource(ROUTES, { category: 'new-cars', country: 'ES' })).toBe(
      'commerce-platform',
    );
    expect(chooseSource(ROUTES, { category: 'new-cars', country: 'IT' })).toBe(
      'dealer-feed',
    );
  });

  it('falls back to the route for everything', () => {
    expect(chooseSource(ROUTES)).toBe('demo');
  });

  it('chooses nobody when nothing fits', () => {
    expect(
      chooseSource([{ for: { country: 'ES' }, use: 'demo' }], {}),
    ).toBeUndefined();
  });
});
