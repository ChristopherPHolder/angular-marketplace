// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { OldAddresses } from './old-addresses';

const boats = mergeConfiguration({
  market: 'boats',
  addresses: {
    domains: [{ host: 'boats.example' }],
    redirects: [
      { from: 'brokers', to: 'listing/sellers/seller-directory' },
      { from: 'yachts', to: 'search/results?f.kind=Yacht' },
    ],
  },
});
const shoes = mergeConfiguration({ market: 'shoes' });

describe(OldAddresses, () => {
  it.each([
    ['/boats/brokers/', '/boats/listing/sellers/seller-directory'],
    [
      '/boats/brokers?from=ad',
      '/boats/listing/sellers/seller-directory?from=ad',
    ],
    ['/boats/yachts?from=ad', '/boats/search/results?f.kind=Yacht'],
    ['/boats/ad/a%C3%B1o', '/boats/listing/details/demo:7'],
    ['/boats/search/results', undefined],
    ['/boats', undefined],
    ['/boats/old/a%C3%B1o', '/boats/search/results?q=a%C3%B1o%26'],
    ['/shoes/brokers', undefined],
    ['/brokers', undefined],
    ['/%E0%A4%A', undefined],
  ])('leads %s to %s', (from, to) => {
    expect(find(from)).toBe(to);
  });

  it('knows whose address it is by the domain', () => {
    expect(find('/brokers/', 'boats.example:443')).toBe(
      '/boats/listing/sellers/seller-directory',
    );
    expect(find('/brokers/', 'other.example')).toBeUndefined();
  });

  it('needs no domain where there is only one market', () => {
    expect(new OldAddresses().find([boats], '/brokers/')).toBe(
      '/boats/listing/sellers/seller-directory',
    );
  });

  const copied = [
    { from: 'ad/año', to: 'listing/details/demo:7' },
    { from: 'old/año', to: 'search/results?q=año%26' },
  ];
  const old = new OldAddresses(new Map([['boats', copied]]));
  const find = (url: string, host?: string) =>
    old.find([boats, shoes], url, host);
});
