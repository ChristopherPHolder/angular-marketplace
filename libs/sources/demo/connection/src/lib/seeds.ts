import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { FoundPlace } from '@marketplace/core/maps/util';
import type { Guide } from '@marketplace/entities/guide/model';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Seller } from '@marketplace/entities/seller/model';
import type { User } from '@marketplace/entities/user/model';
import {
  type City,
  type OwnThings,
  type WorldPerson,
  goodsOf,
} from '@marketplace/sources/made-up/world';

/** What there is of one kind on the first day: made up, nothing, or these records. */
export type Seed<T = SeedRecord> = 'made-up' | 'empty' | readonly T[];

/** As its source keeps it: names of other things may be missing, they follow from the ids. */
export interface SeedRecord {
  readonly id: string;
}

/** What a market starts with instead of a made-up world. Every id is `demo:<number>`. */
export interface Seeds {
  /** By kind, such as `listing` or `conversation`. */
  readonly kinds: Readonly<Record<string, Seed>>;
  /** Where people can say something is. Without them, where its listings are. */
  readonly towns?: Seed<FoundPlace>;
}

/** All a category needs to say. */
export interface SeedCategory extends SeedRecord {
  readonly name: string;
  /** The listing type it holds. */
  readonly type: string;
  readonly parentId?: string;
}
type SeedGuide = Pick<Guide, 'id' | 'title'>;
type SeedListing = Omit<Listing, 'sellerName' | 'categoryName'>;
type SeedSeller = Omit<Seller, 'userName' | 'addressName'>;

/** The people of the demo itself have the numbers up to this one. */
const DEMO_PEOPLE = 100;

/** Whether the market brought anything itself. */
export const bringsRecords = ({ kinds }: Seeds): boolean =>
  Object.values(kinds).some((seed) => typeof seed !== 'string');

/**
 * What to start this kind with. Next to a market's own records everything it
 * doesn't name is empty: nobody should find made-up reviews of real things.
 */
export function seedOf(seeds: Seeds | undefined, kind: string): Seed {
  if (!seeds) return 'made-up';
  // There is always the market itself.
  const others =
    bringsRecords(seeds) && kind !== 'market' ? 'empty' : 'made-up';
  return seeds.kinds[kind] ?? others;
}

export function recordsOf<T extends SeedRecord>(
  seeds: Seeds | undefined,
  kind: string,
): readonly T[] | undefined {
  const seed = seedOf(seeds, kind);
  return typeof seed === 'string' ? undefined : (seed as readonly T[]);
}

/** The parts of the world that other things are named after. */
export function thingsIn(
  seeds: Seeds,
  { catalog }: MarketConfiguration,
): OwnThings {
  const goods = (type: string) => goodsOf(type, catalog[type]?.label ?? type);
  /** Nothing to say about it means the world makes it up. */
  const own = <From extends SeedRecord, To>(
    kind: string,
    read: (one: From) => To,
  ): readonly To[] | undefined => {
    if (seedOf(seeds, kind) === 'made-up') return undefined;
    return (recordsOf<From>(seeds, kind) ?? []).map(read);
  };
  const listings = recordsOf<SeedListing>(seeds, 'listing') ?? [];
  const cityOf = (name = ''): City => {
    const place = listings.find(({ location }) => location.city === name);
    return {
      name,
      country: place?.location.country ?? '',
      postalCode: '',
      coordinates: place?.location.coordinates ?? { latitude: 0, longitude: 0 },
    };
  };
  return {
    people: peopleIn(seeds, cityOf),
    sellers: own('seller', ({ id, name, userId, kind, city }: SeedSeller) => ({
      id,
      name,
      userId,
      kind,
      city: cityOf(city),
      addressId: '',
    })),
    guides: own('guide', ({ id, title }: SeedGuide) => ({ id, name: title })),
    categories: own('category', (one: SeedCategory) => ({
      ...one,
      path: pathOf(one.name),
      goods: goods(one.type),
    })),
    listings: own('listing', (one: SeedListing) => ({
      ...one,
      // A world knows no year to pay for.
      per: one.per === 'year' ? 'once' : one.per,
      description: one.description ?? '',
      goods: goods(one.type),
      city: { ...one.location, name: one.location.city, postalCode: '' },
    })),
  };
}

/** Whoever the market names, and whoever its sellers are. */
function peopleIn(
  seeds: Seeds,
  cityOf: (name?: string) => City,
): readonly WorldPerson[] {
  const users = recordsOf<User>(seeds, 'user') ?? [];
  const taken = users.find(({ id }) => numberOf(id) <= DEMO_PEOPLE);
  if (taken) {
    throw new Error(
      `${taken.id} is one of the people to sign in as: number your own from ${DEMO_PEOPLE + 1}`,
    );
  }
  const named = new Set(users.map(({ id }) => id));
  const sellers = recordsOf<SeedSeller>(seeds, 'seller') ?? [];
  return [
    ...users.map(({ id, name, email, role, city }) => ({
      id,
      name,
      email: email ?? emailOf(id),
      role,
      city: cityOf(city),
      addressId: '',
    })),
    ...sellers
      .filter(
        ({ userId }) => numberOf(userId) > DEMO_PEOPLE && !named.has(userId),
      )
      .map(({ userId, name, city }) => ({
        id: userId,
        name,
        email: emailOf(userId),
        role: 'seller' as const,
        city: cityOf(city),
        addressId: '',
      })),
  ];
}

const numberOf = (id: string) => Number(id.slice('demo:'.length));
const emailOf = (id: string) => `${id.replace(':', '-')}@mail.invalid`;
const pathOf = (name: string) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z\d]+/g, '-')
    .replace(/^-|-$/g, '');
