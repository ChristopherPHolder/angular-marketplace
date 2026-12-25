import type { Book } from '@marketplace/sources/made-up/stand-in';

import {
  ownNumber,
  numberIn,
  optional,
} from '@marketplace/sources/made-up/stand-in';
import {
  Cents,
  Spec,
  Image,
  Point,
  toCents,
  toSpecs,
  toImage,
  toPoint,
} from './formats';
export interface ProductLocation {
  readonly city: string;
  readonly country: string;
  readonly coordinates: Point;
}

/** Something in the shop. */
export interface Product {
  readonly id: string;
  readonly status: string;
  readonly product_type: string;
  readonly name: string;
  readonly body: string | null;
  readonly unit_price: Cents;
  readonly compare_at_price: Cents | null;
  readonly price_unit: string;
  readonly channel: string;
  readonly vendor_id: string;
  readonly vendor_name: string;
  readonly category_id: string;
  readonly category_name: string;
  readonly specs: readonly Spec[];
  readonly images: readonly Image[];
  readonly video_address: string | null;
  readonly location: ProductLocation;
  readonly stock: number;
  readonly review_score: number | null;
  readonly review_count: number;
  readonly ends_at: string | null;
  readonly published_at: string;
}

/** What can be said about one. The rest is up to them. */
export type ProductInput = Omit<
  Product,
  | 'id'
  | 'vendor_name'
  | 'category_name'
  | 'review_score'
  | 'review_count'
  | 'published_at'
>;

const PRICE_UNITS = {
  once: 'ONCE',
  hour: 'HOUR',
  night: 'NIGHT',
  week: 'WEEK',
  month: 'MONTH',
  kilogram: 'KILOGRAM',
};
/** What is there on the first day. */
export function firstProducts({
  world,
  chance,
  money,
}: Book): readonly Product[] {
  return world.listings.map((listing, index) => {
    const sellerId = listing.sellerId;
    const categoryId = listing.categoryId;
    return {
      id: `prod_${index + 1}`,
      status: chance.weighted({
        ACTIVE: 20,
        SOLD_OUT: 2,
        UNLISTED: 1,
        DRAFT: 1,
      }),
      product_type: listing.type,
      name: listing.title,
      body: listing.description,
      unit_price: toCents(listing.price),
      compare_at_price: optional(
        chance.happens(0.2)
          ? money(Math.ceil(listing.price.amount * 1.15))
          : undefined,
        (it) => toCents(it),
      ),
      price_unit: PRICE_UNITS[listing.per],
      channel: listing.saleMode.replaceAll('-', '_').toUpperCase(),
      vendor_id: sellerId,
      vendor_name: world.nameOf('seller', sellerId) ?? '',
      category_id: `col_${ownNumber(categoryId)}`,
      category_name: world.nameOf('category', categoryId) ?? '',
      specs: toSpecs(listing.attributes),
      images: listing.pictures.map(toImage),
      video_address: null,
      location: ((one) => ({
        city: one.city,
        country: one.country,
        coordinates: toPoint(one.coordinates),
      }))({
        city: listing.city.name,
        country: listing.city.country,
        coordinates: listing.city.coordinates,
      }),
      // Whoever asks less for many has many.
      stock:
        chance.between(0, 40) * (listing.attributes['price-steps'] ? 12 : 1),
      review_score: optional(
        chance.happens(0.6) ? chance.between(34, 50) / 10 : undefined,
        (it) => it,
      ),
      review_count: chance.between(0, 120),
      ends_at: null,
      published_at: listing.publishedAt,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newProduct(
  input: ProductInput,
  id: string,
  { world, at }: Book,
): Product {
  return {
    vendor_name: world.nameOf('seller', input.vendor_id) ?? input.vendor_id,
    category_name:
      world.nameOf('category', `demo:${numberIn(input.category_id)}`) ??
      input.category_id,
    review_score: null,
    review_count: 0,
    published_at: at(0),
    ...input,
    id,
  };
}
