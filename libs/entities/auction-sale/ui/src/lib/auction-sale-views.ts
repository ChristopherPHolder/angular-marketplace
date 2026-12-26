import { KindViews } from '@marketplace/core/kinds/util';
import {
  AuctionSale,
  AUCTION_SALE_KIND,
} from '@marketplace/entities/auction-sale/model';
import { AuctionSaleHighlight } from './auction-sale-highlight/auction-sale-highlight';

/** What only auctions have, for the views and pages that all kinds share. */
export const AUCTION_SALE_VIEWS: KindViews<AuctionSale> = {
  kind: AUCTION_SALE_KIND,
  highlight: AuctionSaleHighlight,
};
