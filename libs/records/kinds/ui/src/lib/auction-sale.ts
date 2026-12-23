import {
  AuctionSaleCard,
  AuctionSaleHighlight,
  AuctionSaleInspector,
  AuctionSaleLabel,
  AuctionSaleRow,
  AuctionSaleWays,
} from '@marketplace/entities/auction-sale/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws auctions. */
export const auctionSaleViews: RecordViews = {
  input: 'auctionSale',
  inputs: 'auctionSales',
  ways: AuctionSaleWays,
  row: AuctionSaleRow,
  card: AuctionSaleCard,
  label: AuctionSaleLabel,
  inspector: AuctionSaleInspector,
  looks: [AuctionSaleLabel, AuctionSaleHighlight, AuctionSaleCard],
};
