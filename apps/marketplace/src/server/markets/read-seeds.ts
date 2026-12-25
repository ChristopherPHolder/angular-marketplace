import { KIND_BY_PLURAL } from '@marketplace/server/entities';
import type { Seed, Seeds } from '@marketplace/sources/demo/connection';
import { SAVED, type Subjects } from '@marketplace/core/configuration/util';
import type { FoundPlace } from '@marketplace/core/maps/util';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * What a market file says it starts with: `"reviews": "made-up"`, `"empty"`, or
 * a file next to it with a list. By the name the API uses, such as `listings`.
 */
export type SeedChoices = Readonly<Record<string, string>>;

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
export function readSeeds(folder: string, choices: SeedChoices): Seeds {
  const { towns, favourites: _, ...others } = choices;
  const kinds = Object.entries(others).map(([name, choice]) => {
    const kind = KIND_BY_PLURAL.get(name);
    if (!kind) {
      throw new Error(`"seeds" has "${name}", ${closest(name)}`);
    }
    return [kind, readSeed(folder, name, choice)] as const;
  });
  return {
    kinds: Object.fromEntries(kinds),
    ...(towns && { towns: readSeed<FoundPlace>(folder, 'towns', towns) }),
  };
}

/** Listings and sellers somebody saved, the newest first. */
interface Favourites {
  /** Whose they are, by the id of the person. */
  readonly id: string;
  readonly listings?: readonly string[];
  readonly sellers?: readonly string[];
}

/** What people have saved from the start, by their id. They aren't in any source. */
export function readFavourites(
  folder: string,
  { favourites }: SeedChoices,
): ReadonlyMap<string, Subjects> | undefined {
  if (!favourites) return undefined;
  const seed = readSeed<Favourites>(folder, 'favourites', favourites);
  if (seed === 'made-up') {
    throw new Error(
      '"seeds.favourites": nobody makes them up, say "empty" or which file',
    );
  }
  return new Map(
    (seed === 'empty' ? [] : seed).map(
      ({ id, listings = [], sellers = [] }) => [
        id,
        { [SAVED]: { listings, sellers } },
      ],
    ),
  );
}

/** A market that doesn't choose starts with the folder of its copied site, if it has one. */
export function copiedSeeds(
  folder: string,
  market: string,
): SeedChoices | undefined {
  if (!existsSync(join(folder, market, 'listings.json'))) return undefined;
  return Object.fromEntries(
    Object.entries(COPIED)
      .map(([name, file]) => [name, `./${market}/${file}.json`] as const)
      .filter(([, file]) => existsSync(join(folder, file))),
  );
}

function readSeed<T extends { readonly id: string }>(
  folder: string,
  name: string,
  choice: unknown,
): Seed<T> {
  if (choice === 'made-up' || choice === 'empty') return choice;
  const refuse = (why: string): never => {
    throw new Error(`"seeds.${name}": ${why}`);
  };
  if (typeof choice !== 'string' || !choice.endsWith('.json')) {
    return refuse('say "made-up", "empty", or which .json file it is in');
  }
  const file = join(folder, choice);
  if (!existsSync(file)) return refuse(`there is no file ${file}`);
  let records: unknown;
  try {
    records = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    return refuse(`${file} isn't JSON: ${(error as Error).message}`);
  }
  return Array.isArray(records)
    ? records
    : refuse(`${file} has to hold a list`);
}

function closest(name: string): string {
  const all = [...KIND_BY_PLURAL.keys(), 'favourites', 'towns'];
  const similar = all.filter((one) => one.startsWith(name.slice(0, 3)));
  return similar.length
    ? `did you mean ${similar.join(' or ')}?`
    : 'which nobody keeps here';
}
