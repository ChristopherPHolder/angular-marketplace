import type { FoundPlace } from '@marketplace/core/maps/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Article } from '@marketplace/entities/article/model';
import type { Guide } from '@marketplace/entities/guide/model';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Seller } from '@marketplace/entities/seller/model';
import {
  type City,
  type OwnThings,
  goodsOf,
} from '@marketplace/sources/made-up/world';

/** What a market starts with instead of a made-up world. Every id is `demo:<number>`. */
export interface OwnRecords {
  readonly listings: readonly Omit<Listing, 'sellerName' | 'categoryName'>[];
  readonly sellers: readonly Omit<Seller, 'userName' | 'addressName'>[];
  readonly categories: readonly OwnCategory[];
  readonly guides?: readonly Guide[];
  /** Pages with only words, such as the terms. */
  readonly pages?: readonly Article[];
  /** Where people can say something is. Without them, where the listings are. */
  readonly towns?: readonly FoundPlace[];
}

export interface OwnCategory {
  readonly id: string;
  readonly name: string;
  /** The listing type it holds. */
  readonly type: string;
  readonly parentId?: string;
}

/** Everything else starts empty where a market brings its own things. */
export const STILL_MADE_UP: ReadonlySet<string> = new Set([
  'listing',
  'seller',
  'category',
  'guide',
  'article',
  'user',
  'market',
]);

/** The parts of the world that other things are named after. */
export function thingsIn(
  { listings, sellers, categories }: OwnRecords,
  { catalog }: MarketConfiguration,
): OwnThings {
  const goods = (type: string) => goodsOf(type, catalog[type]?.label ?? type);
  const cityOf = (name: string): City => {
    const [listing] = listings.filter(({ location }) => location.city === name);
    return {
      name,
      country: listing?.location.country ?? '',
      postalCode: '',
      coordinates: listing?.location.coordinates ?? {
        latitude: 0,
        longitude: 0,
      },
    };
  };
  const nameOf = (
    things: readonly { readonly id: string; readonly name: string }[],
    id: string,
    of: string,
  ) => {
    const found = things.find((one) => one.id === id);
    if (!found) throw new Error(`${of} names ${id}, which doesn’t exist`);
    return found.name;
  };
  return {
    // The first three are there already: they are who somebody signs in as.
    people: sellers
      .filter(({ userId }) => Number(userId.slice('demo:'.length)) > 100)
      .map(({ userId, name, city }) => ({
        id: userId,
        name,
        email: `${userId.replace(':', '-')}@mail.invalid`,
        role: 'seller',
        city: cityOf(city),
        addressId: '',
      })),
    sellers: sellers.map(({ id, name, userId, kind, city }) => ({
      id,
      name,
      userId,
      kind,
      city: cityOf(city),
      addressId: '',
    })),
    categories: categories.map((one) => ({
      ...one,
      path: pathOf(one.name),
      goods: goods(one.type),
    })),
    listings: listings.map((listing) => ({
      ...listing,
      // A world knows no year to pay for.
      per: listing.per === 'year' ? 'once' : listing.per,
      description: listing.description ?? '',
      goods: goods(listing.type),
      sellerName: nameOf(sellers, listing.sellerId, listing.id),
      categoryName: nameOf(categories, listing.categoryId, listing.id),
      city: {
        ...listing.location,
        name: listing.location.city,
        postalCode: '',
      },
    })),
  };
}

const pathOf = (name: string) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z\d]+/g, '-')
    .replace(/^-|-$/g, '');
