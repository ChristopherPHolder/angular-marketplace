import type { Book } from './book';

import { ownNumber, optional } from './book';
import {
  Decimal,
  Point,
  toDecimal,
  toJson,
  toAddress,
  toPoint,
  toMillis,
} from './formats';
export interface PartnerAdLocation {
  readonly town: string;
  readonly countryCode: string;
  readonly position: Point;
}

/** Something for sale on their side. */
export interface PartnerAd {
  readonly id: string;
  readonly status: string;
  readonly productType: string;
  readonly headline: string;
  readonly text: string | null;
  readonly askingPrice: Decimal;
  readonly oldPrice: Decimal | null;
  readonly priceUnit: string;
  readonly sellingMode: string;
  readonly shopId: string;
  readonly shopName: string;
  readonly departmentId: string;
  readonly departmentName: string;
  readonly details: string;
  readonly photos: readonly string[];
  readonly videoUrl: string | null;
  readonly place: PartnerAdLocation;
  readonly available: number;
  readonly stars: number | null;
  readonly starCount: number;
  readonly visits: number;
  readonly watchers: number;
  readonly bidCount: number;
  readonly closesAt: number | null;
  readonly promoted: boolean;
  readonly onlineSince: number;
}

const STATUS = {
  draft: 'draft',
  review: 'checking',
  live: 'online',
  reserved: 'reserved',
  paused: 'offline',
  sold: 'sold',
  expired: 'over',
  rejected: 'refused',
};
/** What is there on the first day. */
export function firstAds({ world, chance, at }: Book): readonly PartnerAd[] {
  return world.listings.map((listing, index) => {
    const sellerId = listing.sellerId;
    const categoryId = listing.categoryId;
    return {
      id: `a${index + 1}`,
      status: STATUS[listing.status],
      productType: listing.type,
      headline: listing.title,
      text: `${listing.title}, offered by ${listing.sellerName} on our partner’s marketplace.`,
      askingPrice: toDecimal(listing.price),
      oldPrice: null,
      priceUnit: listing.per,
      sellingMode: listing.saleMode.replace(/-(.)/g, (_, letter: string) =>
        letter.toUpperCase(),
      ),
      shopId: `s${ownNumber(sellerId)}`,
      shopName: world.nameOf('seller', sellerId) ?? '',
      departmentId: `d${ownNumber(categoryId)}`,
      departmentName: world.nameOf('category', categoryId) ?? '',
      details: toJson(listing.attributes),
      photos: listing.pictures.map(toAddress),
      videoUrl: null,
      place: ((one) => ({
        town: one.city,
        countryCode: one.country,
        position: toPoint(one.coordinates),
      }))({
        city: listing.city.name,
        country: listing.city.country,
        coordinates: listing.city.coordinates,
      }),
      available: 1,
      stars: chance.happens(0.6) ? chance.between(30, 50) / 10 : null,
      starCount: chance.between(0, 120),
      visits: chance.between(4, 6000),
      watchers: chance.between(0, 300),
      bidCount: listing.saleMode === 'auction' ? chance.between(0, 18) : 0,
      closesAt: optional(
        listing.saleMode === 'auction' ? at(chance.between(1, 9)) : undefined,
        (it) => toMillis(it),
      ),
      promoted: false,
      onlineSince: toMillis(listing.publishedAt),
    };
  });
}
