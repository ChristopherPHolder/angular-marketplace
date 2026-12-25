import {
  type Subjects,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { MarketDefinition, presets } from '@marketplace/server/markets';
import { NewMarket, defineMarket } from '@marketplace/server/publishing';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { KIND_BY_PLURAL } from '@marketplace/server/entities';
import {
  type Seeds,
  bringsRecords,
} from '@marketplace/sources/demo/connection';
import {
  type SeedChoices,
  copiedSeeds,
  readFavourites,
  readSeeds,
} from './read-seeds';

/**
 * A market of your own, as a file: what the studio asks for, and any section of
 * the configuration that should differ. Each section replaces the whole one.
 */
export interface MarketFile extends NewMarket {
  readonly configuration?: MarketDefinition['configuration'];
  /** What it starts with. It isn't in the configuration, which every browser gets. */
  readonly seeds?: SeedChoices;
}

/** A market this server runs, with what it starts with. */
export interface ChosenMarket extends MarketDefinition {
  readonly seeds?: Seeds;
  /** What its people saved, which no source keeps. */
  readonly personal?: ReadonlyMap<string, Subjects>;
}

export interface MarketChoice {
  /** The demo markets. */
  readonly builtIn: readonly MarketDefinition[];
  /** The addresses to serve. All without one. */
  readonly serve?: readonly string[];
  readonly folder?: string;
}

/** What this server runs. A file may be like a demo market that isn't served. */
export function chooseMarkets({
  builtIn,
  serve,
  folder,
}: MarketChoice): readonly ChosenMarket[] {
  const all = new Map<string, ChosenMarket>(
    builtIn.map((one) => [one.configuration.market, one] as const),
  );
  const files = folder
    ? readdirSync(folder)
        .filter((name) => name.endsWith('.json'))
        .sort()
    : [];
  for (const name of files) {
    const file = JSON.parse(
      readFileSync(join(folder as string, name), 'utf8'),
    ) as MarketFile;
    all.set(file.market, fromFile(file, all, name, folder as string));
  }
  const unknown = serve?.filter((address) => !all.has(address)) ?? [];
  if (unknown.length) {
    throw new Error(`MARKETS names ${unknown.join(', ')}, which don't exist`);
  }
  return [...all]
    .filter(([address]) => !serve || serve.includes(address))
    .map(([, market]) => market);
}

function fromFile(
  file: MarketFile,
  known: ReadonlyMap<string, MarketDefinition>,
  name: string,
  folder: string,
): ChosenMarket {
  const refuse = (why: string): never => {
    throw new Error(`${name}: ${why}`);
  };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(file.market)) {
    refuse('"market" is its address: small letters, digits and dashes');
  }
  if (known.has(file.market)) refuse(`"${file.market}" exists already`);
  if (!file.name?.trim()) refuse('it needs a "name"');
  if (!/^[a-z]{2}(-[A-Z]{2})?$/.test(file.language)) {
    refuse('"language" looks like "en" or "de-AT"');
  }
  if (!/^[A-Z]{3}$/.test(file.currency)) {
    refuse('"currency" looks like "EUR"');
  }
  const preset =
    Object.values(presets).find((one) => one.name === file.preset) ??
    refuse(`there is no preset "${file.preset}"`);
  const like =
    known.get(file.like) ?? refuse(`there is no market "${file.like}"`);
  const defined = defineMarket(file, preset, {
    definition: like,
    configuration: mergeConfiguration(
      like.preset.configuration,
      like.configuration,
    ),
  });
  const market = {
    ...defined,
    configuration: { ...defined.configuration, ...file.configuration },
  };
  const choices = file.seeds ?? copiedSeeds(folder, file.market);
  if (!choices) return market;
  try {
    const seeds = readSeeds(folder, choices);
    return {
      ...market,
      seeds,
      personal: readFavourites(folder, choices),
      sources: withoutSeeded(market.sources, seeds),
    };
  } catch (error) {
    return refuse((error as Error).message);
  }
}

/**
 * Seeds are in the demo source, so nobody else may answer for them. Neither may
 * a stand-in with made-up reviews be asked about things a market really has.
 */
function withoutSeeded(
  sources: MarketDefinition['sources'] = {},
  seeds: Seeds,
): MarketDefinition['sources'] {
  const seeded = new Set(
    bringsRecords(seeds) ? KIND_BY_PLURAL.values() : Object.keys(seeds.kinds),
  );
  return Object.fromEntries(
    Object.entries(sources).filter(([kind]) => !seeded.has(kind)),
  );
}

/** Signing in with our own accounts, also where a market names a stand-in. */
export function withOwnAccounts(
  markets: readonly ChosenMarket[],
): readonly ChosenMarket[] {
  return markets.map(({ sources, ...market }) => {
    if (!sources?.['authentication']) return { ...market, sources };
    const { authentication: _, ...others } = sources;
    return { ...market, sources: others };
  });
}
