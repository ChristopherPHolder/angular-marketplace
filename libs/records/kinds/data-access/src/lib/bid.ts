import {
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import { BID_STATUSES, Bid, bidTitle } from '@marketplace/entities/bid/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load bids, and what is worth knowing about each. */
export const bidData = recordData<Bid>({
  loader: BidLoader,
  repository: BidRepository,
  label: 'Bid',
  failed: 'We couldn’t load the bids',
  titleOf: bidTitle,
  sort: '-placedAt',
  statuses: BID_STATUSES,
  choices: { status: BID_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Bid', kind: 'money' },
    { name: 'placedAt', label: 'Placed', kind: 'date' },
  ],
});
