import { ourWord } from '@marketplace/core/sources/util';
import {
  StockRow,
  fromOwnId,
  fromComma,
  fromJson,
  fromPiped,
  fromAddress,
  StockRowLocation,
  fromLatLng,
  fromDigits,
  fromDotted,
  fromYesNo,
} from '@marketplace/sources/dealer-feed/connection';
import type { Listing } from '@marketplace/entities/listing/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Listing['status'], string>> = {
  draft: 'PREPARING',
  review: 'PREPARED',
  live: 'AVAILABLE',
  reserved: 'RESERVED',
  paused: 'NOT_SHOWN',
  sold: 'SOLD',
  expired: 'RUN_OUT',
  rejected: 'REJECTED',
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

/** Something a dealer has in stock. As a listing of ours. */
export function toListing(stockRow: StockRow): Listing {
  return {
    id: fromOwnId(stockRow.id),
    status: ourWord(STATUS_WORDS, stockRow.STATUS, 'draft'),
    type: stockRow.KIND,
    title: stockRow.NAME,
    description: stockRow.TEXT ?? undefined,
    price: fromComma(stockRow.PRICE),
    previousPrice:
      stockRow.LIST_PRICE === null ? undefined : fromComma(stockRow.LIST_PRICE),
    per: ourWord(PER_WORDS, stockRow.PRICE_UNIT, 'once'),
    saleMode: ourWord(SALE_MODE_WORDS, stockRow.SALE_TYPE, 'fixed-price'),
    sellerId: fromOwnId(stockRow.DEALER_NO),
    sellerName: stockRow.DEALER_NAME,
    categoryId: stockRow.GROUP_NO,
    categoryName: stockRow.GROUP_NAME,
    attributes: fromJson(stockRow.FEATURES),
    pictures: fromPiped(stockRow.PHOTOS).map(fromAddress),
    videoAddress: stockRow.VIDEO ?? undefined,
    location: ((one) => ({
      city: one.CITY,
      country: one.COUNTRY,
      coordinates: fromLatLng(one.COORDINATES),
    }))(JSON.parse(stockRow.LOCATION) as StockRowLocation),
    quantity: fromDigits(stockRow.IN_STOCK),
    rating: stockRow.STARS === null ? undefined : fromDigits(stockRow.STARS),
    reviews: fromDigits(stockRow.STAR_COUNT),
    bids: fromDigits(stockRow.BIDS),
    endsAt:
      stockRow.OFFER_UNTIL === null
        ? undefined
        : fromDotted(stockRow.OFFER_UNTIL),
    sponsored: fromYesNo(stockRow.TOP_OFFER),
    publishedAt: fromDotted(stockRow.LISTED_ON),
    // They don't know these.
    views: 0,
    favorites: 0,
  };
}
