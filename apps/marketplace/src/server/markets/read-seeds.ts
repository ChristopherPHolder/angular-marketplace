import { Effect, FileSystem, Path, Schema } from 'effect';
import { SAVED, type Subjects } from '@marketplace/core/configuration/util';
import type { FoundPlace } from '@marketplace/core/maps/util';
import { KIND_BY_PLURAL } from '@marketplace/server/entities';
import type {
  Seed,
  SeedRecord,
  Seeds,
} from '@marketplace/sources/demo/connection';
import { WrongMarket } from './wrong-market';

/**
 * What a market file says it starts with: `"reviews": "made-up"`, `"empty"`, or
 * a file next to it with a list. By the name the API uses, such as `listings`.
 */
export const SeedChoices = Schema.Record(Schema.String, Schema.String);
export type SeedChoices = typeof SeedChoices.Type;

/** Files a copied site has, in a folder named like the market. */
const COPIED = {
  listings: 'listings',
  sellers: 'sellers',
  categories: 'categories',
  guides: 'guides',
  comments: 'comments',
  users: 'people',
  articles: 'pages',
  towns: 'towns',
};

/** @param folder where the market file is, and what its paths start from */
export const readSeeds = Effect.fn('readSeeds')(function* (
  folder: string,
  { towns, favourites: _, ...others }: SeedChoices,
) {
  const kinds = yield* Effect.forEach(
    Object.entries(others),
    Effect.fnUntraced(function* ([name, choice]) {
      const kind = KIND_BY_PLURAL.get(name);
      if (!kind) {
        return yield* new WrongMarket({
          message: `"seeds" has "${name}", ${closest(name)}`,
        });
      }
      return [kind, yield* readSeed(folder, name, choice)] as const;
    }),
  );
  return {
    kinds: Object.fromEntries(kinds),
    ...(towns && {
      towns: yield* readSeed<FoundPlace>(folder, 'towns', towns),
    }),
  } satisfies Seeds;
});

/** Listings and sellers somebody saved, the newest first. */
interface Favourites {
  /** Whose they are, by the id of the person. */
  readonly id: string;
  readonly listings?: readonly string[];
  readonly sellers?: readonly string[];
}

/** What people have saved from the start, by their id. They aren't in any source. */
export const readFavourites = Effect.fn('readFavourites')(function* (
  folder: string,
  { favourites }: SeedChoices,
) {
  if (!favourites) return undefined;
  const seed = yield* readSeed<Favourites>(folder, 'favourites', favourites);
  if (seed === 'made-up') {
    return yield* new WrongMarket({
      message:
        '"seeds.favourites": nobody makes them up, say "empty" or which file',
    });
  }
  return new Map(
    (seed === 'empty' ? [] : seed).map(
      ({ id, listings = [], sellers = [] }): readonly [string, Subjects] => [
        id,
        { [SAVED]: { listings, sellers } },
      ],
    ),
  );
});

/** A market that doesn't choose starts with the folder of its copied site, if it has one. */
export const copiedSeeds = Effect.fn('copiedSeeds')(function* (
  folder: string,
  market: string,
) {
  const files = yield* FileSystem.FileSystem;
  const { join } = yield* Path.Path;
  const there = yield* Effect.filter(
    Object.entries(COPIED).map(
      ([name, file]) => [name, `./${market}/${file}.json`] as const,
    ),
    ([, file]) => files.exists(join(folder, file)),
  );
  return there.some(([name]) => name === 'listings')
    ? (Object.fromEntries(there) satisfies SeedChoices)
    : undefined;
});

const readJson = Schema.decodeUnknownEffect(
  Schema.fromJsonString(Schema.Unknown),
);

const readSeed = <T extends { readonly id: string } = SeedRecord>(
  folder: string,
  name: string,
  choice: string,
) =>
  Effect.gen(function* () {
    if (choice === 'made-up' || choice === 'empty') return choice;
    const refuse = (why: string) =>
      new WrongMarket({ message: `"seeds.${name}": ${why}` });
    if (!choice.endsWith('.json')) {
      return yield* refuse(
        'say "made-up", "empty", or which .json file it is in',
      );
    }
    const files = yield* FileSystem.FileSystem;
    const { join } = yield* Path.Path;
    const file = join(folder, choice);
    if (!(yield* files.exists(file))) {
      return yield* refuse(`there is no file ${file}`);
    }
    const records = yield* readJson(yield* files.readFileString(file)).pipe(
      Effect.mapError(({ message }) =>
        refuse(`${file} isn't JSON: ${message}`),
      ),
    );
    // What is in each of them is looked at when the market opens.
    return Array.isArray(records)
      ? (records as readonly T[])
      : yield* refuse(`${file} has to hold a list`);
  }).pipe(Effect.map((seed): Seed<T> => seed));

function closest(name: string): string {
  const all = [...KIND_BY_PLURAL.keys(), 'favourites', 'towns'];
  const similar = all.filter((one) => one.startsWith(name.slice(0, 3)));
  return similar.length
    ? `did you mean ${similar.join(' or ')}?`
    : 'which nobody keeps here';
}
