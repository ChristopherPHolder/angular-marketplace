import type { DataSource } from '@marketplace/core/api/util';
import {
  SAVED,
  type Subjects,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  type SeedRecord,
  type Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { readers } from '../registry/readers';
import type { ChosenMarket } from './own-markets';
import { plannedSources } from './planned-sources';

type Item = SeedRecord & Readonly<Record<string, unknown>>;
type Source = Pick<DataSource<Item, unknown>, 'find' | 'list'>;

/** So many of one kind are enough to see what is wrong. */
const MOST_NAMED = 5;

/**
 * Stops a server that would start with a mistake: with half a record, or with
 * one that names something nobody has. It opens everything the market chose,
 * apart from what people changed since.
 */
export async function checkSeeds(
  markets: readonly ChosenMarket[],
): Promise<void> {
  for (const { preset, configuration, seeds, personal } of markets) {
    const { market } = configuration;
    if (!seeds) continue;
    const merged = mergeConfiguration(preset.configuration, configuration);
    const sourceOf = (kind: string, own?: Seeds) => {
      const connection = createDemoConnection({ seedsOf: () => own });
      return plannedSources(
        {},
        connection,
      )(merged)
        .find((one) => one.source === 'demo' && one.kind === kind)
        ?.create() as Source;
    };
    const problems: string[] = [];
    for (const [kind, seed] of Object.entries(seeds.kinds)) {
      try {
        const source = sourceOf(kind, seeds);
        if (typeof seed === 'string') continue;
        problems.push(
          ...namesTwice(seed),
          ...(await wrongIn(kind, seed as readonly Item[], source, () =>
            sourceOf(kind),
          )),
          ...(kind === 'listing' ? withoutType(seed, merged.catalog) : []),
        );
      } catch (error) {
        problems.push(`${kind}: ${(error as Error).message}`);
      }
    }
    problems.push(
      ...(await lostFavourites(personal, (kind) => sourceOf(kind, seeds))),
    );
    if (problems.length) {
      throw new Error(
        [`${market} can't start with its seeds:`, ...new Set(problems)].join(
          '\n  ',
        ),
      );
    }
  }
}

async function wrongIn(
  kind: string,
  seed: readonly Item[],
  source: Source,
  madeUp: () => Source,
): Promise<readonly string[]> {
  const read = readers[kind];
  const items = await source.find(seed.map(({ id }) => id));
  const half = items.filter((item) => !read(item)).slice(0, MOST_NAMED);
  // Those that are made up are whole, so they show what is missing.
  const [whole] = half.length
    ? (await madeUp().list({ pageSize: 1 })).items
    : [];
  return [
    ...half.map((item) => {
      const wrong = differences(kind, item, whole);
      return `${kind} ${item.id} isn't complete${wrong ? `: look at ${wrong}` : ''}`;
    }),
    ...items.flatMap((item) => dangling(kind, item)).slice(0, MOST_NAMED),
  ];
}

/** What a whole one can't take over from this one. */
const differences = (kind: string, item: Item, whole: Item | undefined) =>
  Object.keys(whole ?? {})
    .filter((name) => !readers[kind]({ ...whole, [name]: item[name] }))
    .join(', ');

/** Whose they are and what they saved has to be there as well. */
async function lostFavourites(
  personal: ReadonlyMap<string, Subjects> = new Map(),
  sourceOf: (kind: string) => Source,
): Promise<readonly string[]> {
  const saved = [...personal.values()].map((subjects) => subjects[SAVED]);
  const named = {
    user: [...personal.keys()],
    listing: saved.flatMap(({ listings }) => listings as string[]),
    seller: saved.flatMap(({ sellers }) => sellers as string[]),
  };
  const lost = Object.entries(named).map(async ([kind, ids]) => {
    if (!ids.length) return [];
    const there = new Set((await sourceOf(kind).find(ids)).map(({ id }) => id));
    return ids
      .filter((id) => !there.has(id))
      .map((id) => `favourites name the ${kind} ${id}, who isn't there`);
  });
  return (await Promise.all(lost)).flat().slice(0, MOST_NAMED);
}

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
  seed: readonly SeedRecord[],
  catalog: Readonly<Record<string, unknown>>,
): readonly string[] =>
  (seed as readonly Item[])
    .filter(({ type }) => !Object.hasOwn(catalog, String(type)))
    .slice(0, MOST_NAMED)
    .map(({ id, type }) => `listing ${id} is a "${type}", not in the catalog`);
