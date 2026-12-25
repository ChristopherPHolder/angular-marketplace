import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';
import {
  toComma,
  toJson,
  toPiped,
  toAddress,
  toLatLng,
  toDigits,
  toYesNo,
  toDotted,
} from './formats';
export interface StockRowLocation {
  readonly CITY: string;
  readonly COUNTRY: string;
  readonly COORDINATES: string;
}

/** Something a dealer has in stock. */
export interface StockRow {
  readonly id: string;
  readonly STATUS: string;
  readonly KIND: string;
  readonly NAME: string;
  readonly TEXT: string | null;
  readonly PRICE: string;
  readonly LIST_PRICE: string | null;
  readonly PRICE_UNIT: string;
  readonly SALE_TYPE: string;
  readonly DEALER_NO: string;
  readonly DEALER_NAME: string;
  readonly GROUP_NO: string;
  readonly GROUP_NAME: string;
  readonly FEATURES: string;
  readonly PHOTOS: string;
  readonly VIDEO: string | null;
  readonly LOCATION: string;
  readonly IN_STOCK: string;
  readonly STARS: string | null;
  readonly STAR_COUNT: string;
  readonly BIDS: string;
  readonly OFFER_UNTIL: string | null;
  readonly TOP_OFFER: 'Y' | 'N';
  readonly LISTED_ON: string;
}

/** What is there on the first day. */
export function firstStock({ world, chance }: Book): readonly StockRow[] {
  return world.listings.map((listing, index) => {
    const sellerId = listing.sellerId;
    const categoryId = chance.pick(world.categories).id;
    return {
      id: String(index + 1),
      STATUS:
        listing.status === 'reserved' || listing.status === 'sold'
          ? listing.status.toUpperCase()
          : 'AVAILABLE',
      KIND: listing.type,
      NAME: listing.title,
      TEXT: listing.description,
      PRICE: toComma(listing.price),
      LIST_PRICE: null,
      PRICE_UNIT: listing.per.toUpperCase(),
      SALE_TYPE: 'FIXED_PRICE',
      DEALER_NO: ownNumber(sellerId),
      DEALER_NAME: world.nameOf('seller', sellerId) ?? '',
      GROUP_NO: categoryId,
      GROUP_NAME: world.nameOf('category', categoryId) ?? '',
      FEATURES: toJson(listing.attributes),
      PHOTOS: toPiped(listing.pictures.map(toAddress)),
      VIDEO: null,
      LOCATION: JSON.stringify(
        ((one) => ({
          CITY: one.city,
          COUNTRY: one.country,
          COORDINATES: toLatLng(one.coordinates),
        }))({
          city: listing.city.name,
          country: listing.city.country,
          coordinates: listing.city.coordinates,
        }),
      ),
      IN_STOCK: toDigits(chance.between(1, 4)),
      STARS: chance.happens(0.6) ? toDigits(chance.between(30, 50) / 10) : null,
      STAR_COUNT: toDigits(chance.between(0, 120)),
      BIDS: toDigits(0),
      OFFER_UNTIL: null,
      TOP_OFFER: toYesNo(chance.happens(0.6)),
      LISTED_ON: toDotted(listing.publishedAt),
    };
  });
}
