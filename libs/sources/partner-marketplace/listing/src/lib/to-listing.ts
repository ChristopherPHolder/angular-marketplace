import { ourWord } from '@marketplace/core/sources/util';
import {
  PartnerAd,
  fromOwnId,
  fromDecimal,
  fromJson,
  fromAddress,
  fromPoint,
  fromMillis,
} from '@marketplace/sources/partner-marketplace/connection';
import type { Listing } from '@marketplace/entities/listing/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Listing['status'], string>> = {
  draft: 'draft',
  review: 'checking',
  live: 'online',
  reserved: 'reserved',
  paused: 'offline',
  sold: 'sold',
  expired: 'over',
  rejected: 'refused',
};
const PER_WORDS: Readonly<Record<Listing['per'], string>> = {
  once: 'once',
  hour: 'hour',
  night: 'night',
  week: 'week',
  month: 'month',
  year: 'year',
  kilogram: 'kilogram',
};
const SALE_MODE_WORDS: Readonly<Record<Listing['saleMode'], string>> = {
  'fixed-price': 'fixedPrice',
  offers: 'offers',
  auction: 'auction',
  rental: 'rental',
  booking: 'booking',
  contact: 'contact',
};

/** Something for sale on their side. As a listing of ours. */
export function toListing(partnerAd: PartnerAd): Listing {
  return {
    id: fromOwnId(partnerAd.id),
    status: ourWord(STATUS_WORDS, partnerAd.status, 'draft'),
    type: partnerAd.productType,
    title: partnerAd.headline,
    description: partnerAd.text ?? undefined,
    price: fromDecimal(partnerAd.askingPrice),
    previousPrice:
      partnerAd.oldPrice === null ? undefined : fromDecimal(partnerAd.oldPrice),
    per: ourWord(PER_WORDS, partnerAd.priceUnit, 'once'),
    saleMode: ourWord(SALE_MODE_WORDS, partnerAd.sellingMode, 'fixed-price'),
    sellerId: fromOwnId(partnerAd.shopId),
    sellerName: partnerAd.shopName,
    categoryId: fromOwnId(partnerAd.departmentId),
    categoryName: partnerAd.departmentName,
    attributes: fromJson(partnerAd.details),
    pictures: partnerAd.photos.map(fromAddress),
    videoAddress: partnerAd.videoUrl ?? undefined,
    location: ((one) => ({
      city: one.town,
      country: one.countryCode,
      coordinates: fromPoint(one.position),
    }))(partnerAd.place),
    quantity: partnerAd.available,
    rating: partnerAd.stars ?? undefined,
    reviews: partnerAd.starCount,
    views: partnerAd.visits,
    favorites: partnerAd.watchers,
    bids: partnerAd.bidCount,
    endsAt:
      partnerAd.closesAt === null ? undefined : fromMillis(partnerAd.closesAt),
    sponsored: partnerAd.promoted,
    publishedAt: fromMillis(partnerAd.onlineSince),
  };
}
