import { KindViews } from '@marketplace/core/kinds/util';
import { Bid, BID_KIND } from '@marketplace/entities/bid/model';
import { BidHighlight } from './bid-highlight/bid-highlight';

/** What only bids have, for the views and pages that all kinds share. */
export const BID_VIEWS: KindViews<Bid> = {
  kind: BID_KIND,
  highlight: BidHighlight,
};
