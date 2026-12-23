// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { MarketDefinition } from './market-definition';
import { markets } from './markets';
import { LANDING } from './page-parts';

const named = markets.map((market) => ({
  name: market.configuration.name,
  market,
}));

/** What a market says about itself. The app checks what it names elsewhere. */
describe('demo markets', () => {
  it('have addresses of their own', () => {
    const addresses = markets.map(({ configuration }) => configuration.market);

    expect(new Set(addresses).size).toBe(markets.length);
  });

  it('greet people in words of their own', () => {
    const greetings = markets
      .map((market) => merge(market).pages[LANDING].slots['hero'])
      .map((hero) => hero.flatMap(({ widgets }) => widgets))
      .map((widgets) => JSON.stringify(widgets.at(-1)));

    // What an event or an article is called differs by itself.
    const written = greetings.filter((one) => !/event|editorial/.test(one));
    expect(written.filter((one) => !one.includes('title'))).toEqual([]);
    expect(new Set(written).size).toBe(written.length);
  });

  it.each(named)('$name names categories it sells', ({ market }) => {
    const { catalog } = merge(market);

    const named = Object.values(market.sources ?? {})
      .flat()
      .flatMap((route) => route.for?.category ?? []);

    expect(named.filter((category) => !(category in catalog))).toEqual([]);
  });

  const merge = ({ preset, configuration }: MarketDefinition) =>
    mergeConfiguration(preset.configuration, configuration);
});
