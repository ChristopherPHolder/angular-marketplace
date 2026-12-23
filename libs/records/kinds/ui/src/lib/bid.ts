import {
  BidCard,
  BidHighlight,
  BidInspector,
  BidLabel,
  BidRow,
  BidWays,
} from '@marketplace/entities/bid/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws bids. */
export const bidViews: RecordViews = {
  input: 'bid',
  inputs: 'bids',
  ways: BidWays,
  row: BidRow,
  card: BidCard,
  label: BidLabel,
  inspector: BidInspector,
  looks: [BidLabel, BidHighlight, BidCard],
};
