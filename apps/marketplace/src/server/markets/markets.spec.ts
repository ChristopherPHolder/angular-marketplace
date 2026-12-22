// @vitest-environment node
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { makeWorld } from '@marketplace/sources/made-up/world';
import { problemsOf } from '../testing/configuration-problems';
import { optionProblemsOf } from '../testing/option-problems';
import { readPlan } from '../testing/plan';
import { expandModules } from './expand-modules';
import { markets } from './index';
import { MarketDefinition } from './market-definition';
import { LANDING } from './page-parts';

const named = markets.map((market) => ({
  name: market.configuration.name,
  market,
}));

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
    const { modules, pages, navigation, catalog } = merge(market);
    const on = expandModules(modules);

    const shown = [...Object.values(pages), ...Object.values(catalog)]
      .flatMap(({ slots = {} }) => Object.values(slots).flat())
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

  it.each(named)('$name names categories it sells', ({ market }) => {
    const { catalog } = merge(market);

    const named = Object.values(market.sources ?? {})
      .flat()
      .flatMap((route) => route.for?.category ?? []);

    expect(named.filter((category) => !(category in catalog))).toEqual([]);
  });

  it.each(named)('$name has the files its listings point to', ({ market }) => {
    const { listings } = makeWorld(merge(market), new Date('2026-05-04'));

    const files = new Set(JSON.stringify(listings).match(/\/demo\/[\w.-]+/g));

    const missing = [...files].filter(
      (file) => !existsSync(join('apps/marketplace/public', file)),
    );
    expect(missing).toEqual([]);
  });

  const merge = ({ preset, configuration }: MarketDefinition) =>
    mergeConfiguration(preset.configuration, configuration);
  /** `purchase/bag/buy-box` → `purchase/bag` */
  const domainOf = (widget: string) => widget.split('/').slice(0, 2).join('/');
});
