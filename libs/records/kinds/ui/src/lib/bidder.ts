import {
  BidderCard,
  BidderHighlight,
  BidderInspector,
  BidderLabel,
  BidderRow,
  BidderWays,
} from '@marketplace/entities/bidder/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws bidders. */
export const bidderViews: RecordViews = {
  input: 'bidder',
  inputs: 'bidders',
  ways: BidderWays,
  row: BidderRow,
  card: BidderCard,
  label: BidderLabel,
  inspector: BidderInspector,
  looks: [BidderLabel, BidderHighlight, BidderCard],
};
