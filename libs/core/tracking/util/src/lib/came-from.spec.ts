import { cameFrom } from './came-from';

describe(cameFrom, () => {
  const HERE = 'https://market.example/sneakers';

  it.each([
    [HERE, '', 'direct'],
    [HERE, 'https://market.example/sneakers/search', 'direct'],
    [HERE, 'https://www.google.de/', 'search-engines'],
    [HERE, 'https://t.co/abc', 'social-media'],
    [HERE, 'https://l.instagram.com/', 'social-media'],
    [HERE, 'https://blog.example/best-sneakers', 'other-sites'],
    [`${HERE}?utm_medium=email`, '', 'newsletter'],
    [`${HERE}?utm_medium=cpc`, 'https://www.google.de/', 'ads'],
    [`${HERE}?gclid=1`, 'https://www.google.de/', 'ads'],
  ])('knows from %s and "%s" that it was %s', (address, referrer, from) => {
    expect(cameFrom(address, referrer)).toBe(from);
  });
});
