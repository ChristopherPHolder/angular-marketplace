// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { problemsOf } from '../testing/configuration-problems';
import { optionProblemsOf } from '../testing/option-problems';
import { readPlan } from '../testing/plan';
import { expandModules } from './expand-modules';
import { markets } from './index';
import { MarketDefinition } from './market-definition';

const named = markets.map((market) => ({
  name: market.configuration.name,
  market,
}));

describe('demo markets', () => {
  it('have addresses of their own', () => {
    const addresses = markets.map(({ configuration }) => configuration.market);

    expect(new Set(addresses).size).toBe(markets.length);
  });

  it.each(named)('$name names only what the plan has', ({ market }) => {
    expect(problemsOf(merge(market))).toEqual([]);
  });

  it.each(named)(
    '$name gives layouts options they know',
    async ({ market }) => {
      expect(await optionProblemsOf(merge(market))).toEqual([]);
    },
  );

  it.each(named)('$name switched on what its pages show', ({ market }) => {
    const { modules, pages, navigation } = merge(market);
    const on = expandModules(modules);

    const shown = Object.values(pages)
      .flatMap(({ slots }) => Object.values(slots).flat())
      .flatMap(({ widgets }) => widgets.map(({ widget }) => widget));
    const linked = navigation.flatMap(({ module }) => module ?? []);
    const needed = [...shown.map((widget) => domainOf(widget)), ...linked];

    expect(needed.filter((module) => !on.includes(module))).toEqual([]);
  });

  it.each(named)('$name chose modules that exist', ({ market }) => {
    const { areas, modules } = readPlan();
    const known = [...modules, ...areas.map((area) => `${area}/*`)];

    expect(
      merge(market).modules.filter((module) => !known.includes(module)),
    ).toEqual([]);
  });

  it.each(named)('$name gets its data from sources we have', ({ market }) => {
    const used = Object.values(market.sources ?? {})
      .flat()
      .map(({ use }) => use);

    expect(readPlan().sources).toEqual(expect.arrayContaining(used));
  });

  const merge = ({ preset, configuration }: MarketDefinition) =>
    mergeConfiguration(preset.configuration, configuration);
  /** `purchase/bag/buy-box` → `purchase/bag` */
  const domainOf = (widget: string) => widget.split('/').slice(0, 2).join('/');
});
