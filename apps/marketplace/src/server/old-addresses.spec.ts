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
    ['/shoes/brokers', undefined],
    ['/brokers', undefined],
    ['/%E0%A4%A', undefined],
  ])('leads %s to %s', (from, to) => {
    expect(createOldAddresses().find(from)).toBe(to);
  });

  it('knows whose address it is by the domain', () => {
    const old = createOldAddresses();

    expect(old.find('/brokers/', 'boats.example:443')).toBe(
      '/boats/listing/sellers/seller-directory',
    );
    expect(old.find('/brokers/', 'other.example')).toBeUndefined();
  });

  it('needs no domain where there is only one market', () => {
    expect(createOldAddresses([boats]).find('/brokers/')).toBe(
      '/boats/listing/sellers/seller-directory',
    );
  });

  function createOldAddresses(all = [boats, shoes]) {
    return new OldAddresses({
      configurations: () => all,
      copied: (market) =>
        market === 'boats'
          ? [{ from: 'ad/año', to: 'listing/details/demo:7' }]
          : [],
    });
  }
});
