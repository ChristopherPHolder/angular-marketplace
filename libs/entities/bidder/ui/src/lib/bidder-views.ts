import { KindViews } from '@marketplace/core/kinds/util';
import { Bidder, BIDDER_KIND } from '@marketplace/entities/bidder/model';
import { BidderHighlight } from './bidder-highlight/bidder-highlight';

/** What only bidders have, for the views and pages that all kinds share. */
export const BIDDER_VIEWS: KindViews<Bidder> = {
  kind: BIDDER_KIND,
  highlight: BidderHighlight,
};
