import {
  QuoteCard,
  QuoteHighlight,
  QuoteInspector,
  QuoteLabel,
  QuoteRow,
  QuoteTile,
  QuoteWays,
} from '@marketplace/entities/quote/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws quotes. */
export const quoteViews: RecordViews = {
  input: 'quote',
  inputs: 'quotes',
  ways: QuoteWays,
  row: QuoteRow,
  card: QuoteCard,
  label: QuoteLabel,
  inspector: QuoteInspector,
  looks: [QuoteLabel, QuoteHighlight, QuoteCard, QuoteTile],
};
