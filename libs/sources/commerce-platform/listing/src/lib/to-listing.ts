import { ourWord } from '@marketplace/core/sources/util';
import {
  Product,
  ProductInput,
  fromOwnId,
  fromCents,
  toCents,
  toOwnId,
  fromSpecs,
  toSpecs,
  fromImage,
  toImage,
  fromPoint,
  toPoint,
} from '@marketplace/sources/commerce-platform/connection';
import type {
  Listing,
  ListingDraft,
} from '@marketplace/entities/listing/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Listing['status'], string>> = {
  draft: 'DRAFT',
  review: 'PENDING',
  live: 'ACTIVE',
  reserved: 'ON_HOLD',
  paused: 'UNLISTED',
  sold: 'SOLD_OUT',
  expired: 'ENDED',
  rejected: 'DECLINED',
};
const PER_WORDS: Readonly<Record<Listing['per'], string>> = {
  once: 'ONCE',
  hour: 'HOUR',
  night: 'NIGHT',
  week: 'WEEK',
  month: 'MONTH',
  year: 'YEAR',
  kilogram: 'KILOGRAM',
};
const SALE_MODE_WORDS: Readonly<Record<Listing['saleMode'], string>> = {
  'fixed-price': 'FIXED_PRICE',
  offers: 'OFFERS',
  auction: 'AUCTION',
  rental: 'RENTAL',
  booking: 'BOOKING',
  contact: 'CONTACT',
};

/** Something in the shop. As a listing of ours. */
export function toListing(product: Product): Listing {
  return {
    id: fromOwnId(product.id),
    status: ourWord(STATUS_WORDS, product.status, 'draft'),
    type: product.product_type,
    title: product.name,
    description: product.body ?? undefined,
    price: fromCents(product.unit_price),
    previousPrice:
      product.compare_at_price === null
        ? undefined
        : fromCents(product.compare_at_price),
    per: ourWord(PER_WORDS, product.price_unit, 'once'),
    saleMode: ourWord(SALE_MODE_WORDS, product.channel, 'fixed-price'),
    sellerId: product.vendor_id,
    sellerName: product.vendor_name,
    categoryId: fromOwnId(product.category_id),
    categoryName: product.category_name,
    attributes: fromSpecs(product.specs),
    pictures: product.images.map(fromImage),
    videoAddress: product.video_address ?? undefined,
    location: ((one) => ({
      city: one.city,
      country: one.country,
      coordinates: fromPoint(one.coordinates),
    }))(product.location),
    quantity: product.stock,
    rating: product.review_score ?? undefined,
    reviews: product.review_count,
    endsAt: product.ends_at ?? undefined,
    publishedAt: product.published_at,
    // They don't know these.
    views: 0,
    favorites: 0,
    bids: 0,
    sponsored: false,
  };
}

export function fromListing(listing: ListingDraft): ProductInput {
  return {
    status: STATUS_WORDS[listing.status ?? 'draft'],
    product_type: listing.type,
    name: listing.title,
    body: listing.description ?? null,
    unit_price: toCents(listing.price),
    compare_at_price:
      listing.previousPrice === undefined
        ? null
        : toCents(listing.previousPrice),
    price_unit: PER_WORDS[listing.per],
    channel: SALE_MODE_WORDS[listing.saleMode],
    vendor_id: listing.sellerId,
    category_id: toOwnId(listing.categoryId),
    specs: toSpecs(listing.attributes),
    images: listing.pictures.map(toImage),
    video_address: listing.videoAddress ?? null,
    location: ((one) => ({
      city: one.city,
      country: one.country,
      coordinates: toPoint(one.coordinates),
    }))(listing.location),
    stock: listing.quantity,
    ends_at: listing.endsAt ?? null,
  };
}
