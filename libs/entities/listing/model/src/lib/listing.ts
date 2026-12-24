import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AttributeValues } from '@marketplace/core/catalog/util';
import type { Coordinates } from '@marketplace/toolkit/geometry';
import type {
  ListingPer,
  ListingSaleMode,
  ListingStatus,
} from './listing-options';

export interface ListingLocation {
  readonly city: string;
  readonly country: string;
  readonly coordinates: Coordinates;
}

/** One listing, whichever source it comes from. */
export interface Listing {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ListingStatus;
  readonly type: string;
  readonly title: string;
  readonly description?: string;
  readonly price: Money;
  readonly previousPrice?: Money;
  readonly per: ListingPer;
  readonly saleMode: ListingSaleMode;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly sellerLogo?: Picture;
  readonly categoryId: string;
  readonly categoryName: string;
  /** What the market's catalog asks about this type. */
  readonly attributes: AttributeValues;
  readonly pictures: readonly Picture[];
  readonly videoAddress?: string;
  readonly location: ListingLocation;
  readonly quantity: number;
  readonly rating?: number;
  readonly reviews: number;
  readonly views: number;
  readonly favorites: number;
  readonly bids: number;
  readonly endsAt?: string;
  readonly sponsored: boolean;
  readonly publishedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ListingDraft = Omit<
  Listing,
  | 'id'
  | 'sellerName'
  | 'sellerLogo'
  | 'categoryName'
  | 'rating'
  | 'reviews'
  | 'views'
  | 'favorites'
  | 'bids'
  | 'sponsored'
  | 'publishedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ListingStatus;
};
