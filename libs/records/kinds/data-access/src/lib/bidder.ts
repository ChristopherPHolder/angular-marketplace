import {
  BidderLoader,
  BidderRepository,
} from '@marketplace/entities/bidder/data-access';
import {
  BIDDER_STATUSES,
  BIDDER_WAY_OPTIONS,
  Bidder,
  bidderTitle,
} from '@marketplace/entities/bidder/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load bidders, and what is worth knowing about each. */
export const bidderData = recordData<Bidder>({
  loader: BidderLoader,
  repository: BidderRepository,
  label: 'Bidder',
  failed: 'We couldn’t load the bidders',
  titleOf: bidderTitle,
  sort: 'paddle',
  statuses: BIDDER_STATUSES,
  choices: { status: BIDDER_STATUSES, way: BIDDER_WAY_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'limit', label: 'Up to', kind: 'money' },
    { name: 'way', label: 'Bids', kind: 'choice' },
  ],
});
