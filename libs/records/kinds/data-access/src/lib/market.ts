import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import {
  MARKET_STATUSES,
  Market,
  marketTitle,
} from '@marketplace/entities/market/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load markets, and what is worth knowing about each. */
export const marketData = recordData<Market>({
  loader: MarketLoader,
  repository: MarketRepository,
  label: 'Market',
  failed: 'We couldn’t load the markets',
  titleOf: marketTitle,
  sort: 'name',
  statuses: MARKET_STATUSES,
  choices: { status: MARKET_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'publishedAt', label: 'Last published', kind: 'date' },
    { name: 'listings', label: 'Listings', kind: 'number' },
  ],
});
