import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
  Listing,
  listingTitle,
} from '@marketplace/entities/listing/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load listings, and what is worth knowing about each. */
export const listingData = recordData<Listing>({
  loader: ListingLoader,
  repository: ListingRepository,
  label: 'Listing',
  failed: 'We couldn’t load the listings',
  titleOf: listingTitle,
  sort: '-publishedAt',
  statuses: LISTING_STATUSES,
  choices: {
    status: LISTING_STATUSES,
    per: LISTING_PER_OPTIONS,
    saleMode: LISTING_SALE_MODE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'per', label: 'Priced per', kind: 'choice' },
  ],
});
