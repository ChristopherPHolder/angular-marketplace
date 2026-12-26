import { Cause, Effect } from 'effect';
import {
  SAVED,
  type Subjects,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import type { DataSource } from '@marketplace/core/sources/util';
import {
  type Seed,
  type SeedRecord,
  type Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { kinds } from '../registry/kinds';
import type { ChosenMarket } from './own-markets';
import { plannedSources } from './planned-sources';
import { WrongMarket } from './wrong-market';

type Item = SeedRecord & Readonly<Record<string, unknown>>;
type Source = Pick<DataSource<Item, unknown>, 'find' | 'list'>;
type SourceOf = (kind: string) => Source;

/** So many of one kind are enough to see what is wrong. */
const MOST_NAMED = 5;

/**
 * Stops a server that would start with a mistake: with half a record, or with
 * one that names something nobody has. It opens everything the market chose,
 * apart from what people changed since.
 */
export const checkSeeds = Effect.fn('checkSeeds')(function* (
  markets: readonly ChosenMarket[],
) {
  for (const { preset, configuration, seeds, personal } of markets) {
    if (!seeds) continue;
    const merged = mergeConfiguration(preset.configuration, configuration);
    const sourcesWith = (own?: Seeds): SourceOf => {
      const connection = createDemoConnection({ seedsOf: () => own });
      const all = plannedSources({}, connection)(merged);
      return (kind) =>
        all
          .find((one) => one.source === 'demo' && one.kind === kind)
          ?.create() as Source;
    };
    const own = sourcesWith(seeds);
    const problems = yield* Effect.forEach(
      Object.entries(seeds.kinds),
      ([kind, seed]) =>
        wrongIn(kind, seed, own, sourcesWith()).pipe(
          Effect.map((wrong) => [
            ...wrong,
            ...(kind === 'listing' ? withoutType(seed, merged.catalog) : []),
          ]),
          // What can't be made up breaks while it is.
          Effect.catchCause((cause) =>
            Effect.succeed([
              `${kind}: ${Cause.prettyErrors(cause)[0]?.message}`,
            ]),
          ),
        ),
    );
    const all = [...problems.flat(), ...(yield* lostFavourites(personal, own))];
    if (all.length) {
      return yield* new WrongMarket({
        message: [
          `${configuration.market} can't start with its seeds:`,
          ...new Set(all),
        ].join('\n  '),
      });
    }
  }
});

const wrongIn = Effect.fnUntraced(function* (
  kind: string,
  seed: Seed,
  own: SourceOf,
  madeUp: SourceOf,
) {
  // Opening it makes up what it should.
  const source = own(kind);
  if (typeof seed === 'string') return [];
  const items = yield* source.find(seed.map(({ id }) => id));
  const half = items
    .filter((item) => !kinds[kind].read(item))
    .slice(0, MOST_NAMED);
  // Those that are made up are whole, so they show what is missing.
  const [whole] = half.length
    ? (yield* madeUp(kind).list({ pageSize: 1 })).items
    : [];
  return [
    ...namesTwice(seed),
    ...half.map((item) => {
      const wrong = differences(kind, item, whole);
      return `${kind} ${item.id} isn't complete${wrong ? `: look at ${wrong}` : ''}`;
    }),
    ...items.flatMap((item) => dangling(kind, item)).slice(0, MOST_NAMED),
  ];
});

/** What a whole one can't take over from this one. */
const differences = (kind: string, item: Item, whole: Item | undefined) =>
  Object.keys(whole ?? {})
    .filter((name) => !kinds[kind].read({ ...whole, [name]: item[name] }))
    .join(', ');

/** Whose they are and what they saved has to be there as well. */
const lostFavourites = Effect.fnUntraced(function* (
  personal: ReadonlyMap<string, Subjects> = new Map(),
  own: SourceOf,
) {
  const saved = [...personal.values()].map((subjects) => subjects[SAVED]);
  const named = {
    user: [...personal.keys()],
    listing: saved.flatMap(({ listings }) => listings as string[]),
    seller: saved.flatMap(({ sellers }) => sellers as string[]),
  };
  const lost = yield* Effect.forEach(
    Object.entries(named).filter(([, ids]) => ids.length),
    ([kind, ids]) =>
      Effect.map(own(kind).find(ids), (found) => {
        const there = new Set(found.map(({ id }) => id));
        return ids
          .filter((id) => !there.has(id))
          .map((id) => `favourites name the ${kind} ${id}, who isn't there`);
      }),
  );
  return lost.flat().slice(0, MOST_NAMED);
});

/** Whoever isn't there is called by their id. */
const dangling = (kind: string, item: Item): readonly string[] =>
  Object.entries(item).flatMap(([name, id]) => {
    if (!name.endsWith('Id') || typeof id !== 'string') return [];
    return item[name.replace(/Id$/, 'Name')] === id
      ? [`${kind} ${item.id} has "${name}": "${id}", which doesn't exist`]
      : [];
  });

function namesTwice(seed: readonly SeedRecord[]): readonly string[] {
  const seen = new Set<string>();
  return seed.flatMap(({ id }) => {
    if (!/^demo:\d+$/.test(id)) return [`"${id}" isn't an id like demo:12`];
    const isKnown = seen.has(id);
    seen.add(id);
    return isKnown ? [`${id} is there twice`] : [];
  });
}

const withoutType = (
  seed: Seed,
  catalog: Readonly<Record<string, unknown>>,
): readonly string[] =>
  typeof seed === 'string'
    ? []
    : (seed as readonly Item[])
        .filter(({ type }) => !Object.hasOwn(catalog, String(type)))
        .slice(0, MOST_NAMED)
        .map(
          ({ id, type }) => `listing ${id} is a "${type}", not in the catalog`,
        );
