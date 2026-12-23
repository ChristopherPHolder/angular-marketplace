import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
  AuctionSale,
  auctionSaleTitle,
} from '@marketplace/entities/auction-sale/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load auctions, and what is worth knowing about each. */
export const auctionSaleData = recordData<AuctionSale>({
  loader: AuctionSaleLoader,
  repository: AuctionSaleRepository,
  label: 'Auction',
  failed: 'We couldn’t load the auctions',
  titleOf: auctionSaleTitle,
  sort: 'startsAt',
  statuses: AUCTION_SALE_STATUSES,
  choices: { status: AUCTION_SALE_STATUSES, kind: AUCTION_SALE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'total', label: 'Sold for', kind: 'money' },
    { name: 'kind', label: 'Where', kind: 'choice' },
  ],
});
