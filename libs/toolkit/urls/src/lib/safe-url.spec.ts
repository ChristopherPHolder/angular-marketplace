import { safeReturnUrl, safeWebsite, siteName } from './safe-url';

describe(safeReturnUrl, () => {
  it('goes back to a page of this app', () => {
    expect(safeReturnUrl('/orders/12?tab=returns#notes')).toBe(
      '/orders/12?tab=returns#notes',
    );
  });

  it.each([
    'https://evil.example',
    '//evil.example',
    '/\\evil.example',
    '/\t/evil.example',
    '/.//evil.example',
    'javascript:alert(1)',
    'orders',
    '',
    null,
  ])('refuses %j', (url) => {
    expect(safeReturnUrl(url, '/account')).toBe('/account');
  });
});

describe(safeWebsite, () => {
  it('completes what people type', () => {
    expect(safeWebsite(' shop.example/chairs ')).toBe(
      'https://shop.example/chairs',
    );
  });

  it.each(['javascript:alert(1)', 'https://bank@evil.example', 'shop'])(
    'refuses %s',
    (url) => {
      expect(safeWebsite(url)).toBeUndefined();
    },
  );
});

describe(siteName, () => {
  it('shows only the site', () => {
    expect(siteName('https://www.shop.example/a?b=1')).toBe('shop.example');
    expect(siteName('not a link')).toBe('');
  });
});
