import {
  MarketCard,
  MarketHeader,
  MarketHighlight,
  MarketInspector,
  MarketLabel,
  MarketSummary,
  MarketTile,
  MarketWays,
} from '@marketplace/entities/market/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws markets. */
export const marketViews: RecordViews = {
  input: 'market',
  inputs: 'markets',
  ways: MarketWays,
  row: MarketCard,
  card: MarketCard,
  label: MarketLabel,
  inspector: MarketInspector,
  looks: [
    MarketLabel,
    MarketHighlight,
    MarketCard,
    MarketTile,
    MarketHeader,
    MarketSummary,
  ],
};
