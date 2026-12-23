import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import {
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
  Seller,
  sellerTitle,
} from '@marketplace/entities/seller/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load sellers, and what is worth knowing about each. */
export const sellerData = recordData<Seller>({
  loader: SellerLoader,
  repository: SellerRepository,
  label: 'Seller',
  failed: 'We couldn’t load the sellers',
  titleOf: sellerTitle,
  sort: '-rating',
  statuses: SELLER_STATUSES,
  choices: { status: SELLER_STATUSES, kind: SELLER_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'joinedAt', label: 'Here since', kind: 'date' },
  ],
});
