// @vitest-environment node
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { NodeServices } from '@effect/platform-node';
import { Effect } from 'effect';
import {
  mergeConfiguration,
  sectionsIn,
} from '@marketplace/core/configuration/util';
import { makeWorld } from '@marketplace/sources/made-up/world';
import { problemsOf } from '../testing/configuration-problems';
import {
  optionProblemsOf,
  widgetOptionProblemsOf,
} from '../testing/option-problems';
import { readPlan } from '../testing/plan';
import { expandModules } from '@marketplace/server/domains';
import {
  MarketDefinition,
  PERSONAL_PAGES,
  WORK_PAGES,
  markets,
} from '@marketplace/server/markets';
import { chooseMarkets } from './own-markets';

/** The demo markets, and those of `markets/`, the folder of files. */
const all = await Effect.runPromise(
  chooseMarkets({ builtIn: markets, folder: 'markets' }).pipe(
    Effect.provide(NodeServices.layer),
  ),
);
const named = all.map((market) => ({
  name: market.configuration.name,
  market,
}));

describe('the markets in this repository', () => {
  it.each(named)('$name names only what the plan has', ({ market }) => {
    expect(problemsOf(merge(market))).toEqual([]);
  });

  it.each(named)(
    '$name gives layouts options they know',
    async ({ market }) => {
      expect(await optionProblemsOf(merge(market))).toEqual([]);
    },
  );

  it.each(named)(
    '$name gives the widgets of its kinds options they know',
    async ({ market }) => {
      expect(await widgetOptionProblemsOf(merge(market))).toEqual([]);
    },
  );

  it.each(named)('$name switched on what its pages show', ({ market }) => {
    const { modules, pages, navigation, catalog } = merge(market);
    const on = expandModules(modules);

    // Those are the same everywhere, and leave out what a market doesn't do.
    const own = Object.entries(pages).filter(
      ([page]) => !(page in WORK_PAGES || page in PERSONAL_PAGES),
    );
    const shown = [...own.map(([, page]) => page), ...Object.values(catalog)]
      .flatMap(({ slots = {} }) => sectionsIn(slots))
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
