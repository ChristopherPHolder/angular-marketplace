import { Effect, FileSystem, Path, Schema } from 'effect';
import {
  ConfigurationLayer,
  Subjects,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { KIND_BY_PLURAL } from '@marketplace/server/entities';
import { answerOf } from '@marketplace/server/http';
import { MarketDefinition, presets } from '@marketplace/server/markets';
import { NewMarket, defineMarket } from '@marketplace/server/publishing';
import { Seeds, bringsRecords } from '@marketplace/sources/demo/connection';
import {
  SeedChoices,
  copiedSeeds,
  readFavourites,
  readSeeds,
} from './read-seeds';
import { WrongMarket } from './wrong-market';

/**
 * A market of your own, as a file: what the studio asks for, and any section of
 * the configuration that should differ. Each section replaces the whole one.
 */
const MarketFile = Schema.Struct({
  ...NewMarket.fields,
  configuration: Schema.optionalKey(answerOf<ConfigurationLayer>()),
  // What it starts with. It isn't in the configuration, which every browser gets.
  seeds: Schema.optionalKey(SeedChoices),
});
const readFile = Schema.decodeUnknownEffect(Schema.fromJsonString(MarketFile));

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

type Known = ReadonlyMap<string, ChosenMarket>;

/** What this server runs. A file may be like a demo market that isn't served. */
export const chooseMarkets = Effect.fn('chooseMarkets')(function* ({
  builtIn,
  serve,
  folder,
}: MarketChoice) {
  const all = new Map<string, ChosenMarket>(
    builtIn.map((one) => [one.configuration.market, one] as const),
  );
  if (folder) {
    const files = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const names = yield* files.readDirectory(folder);
    // One after the other: a market may be like the one in the file before.
    for (const name of names.filter((one) => one.endsWith('.json')).sort()) {
      const text = yield* files.readFileString(path.join(folder, name));
      const market = yield* fromFile(text, all, folder).pipe(
        Effect.mapError(
          ({ message }) => new WrongMarket({ message: `${name}: ${message}` }),
        ),
      );
      all.set(market.configuration.market, market);
    }
  }
  const unknown = serve?.filter((address) => !all.has(address)) ?? [];
  if (unknown.length) {
    return yield* new WrongMarket({
      message: `MARKETS names ${unknown.join(', ')}, which don't exist`,
    });
  }
  return [...all]
    .filter(([address]) => !serve || serve.includes(address))
    .map(([, market]) => market);
});

const fromFile = Effect.fnUntraced(function* (
  text: string,
  known: Known,
  folder: string,
) {
  const file = yield* readFile(text);
  if (known.has(file.market)) {
    return yield* new WrongMarket({
      message: `"${file.market}" exists already`,
    });
  }
  const preset = Object.values(presets).find(
    ({ name }) => name === file.preset,
  );
  const like = known.get(file.like);
  if (!preset || !like) {
    return yield* new WrongMarket({
      message: preset
        ? `there is no market "${file.like}"`
        : `there is no preset "${file.preset}"`,
    });
  }
  const defined = defineMarket(file, preset, {
    definition: like,
    configuration: mergeConfiguration(
      like.preset.configuration,
      like.configuration,
    ),
  });
  const market: ChosenMarket = {
    ...defined,
    configuration: { ...defined.configuration, ...file.configuration },
  };
  const choices = file.seeds ?? (yield* copiedSeeds(folder, file.market));
  if (!choices) return market;
  const seeds = yield* readSeeds(folder, choices);
  return {
    ...market,
    seeds,
    personal: yield* readFavourites(folder, choices),
    sources: withoutSeeded(market.sources, seeds),
  };
});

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
