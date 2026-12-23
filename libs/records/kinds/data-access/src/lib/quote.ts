import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import {
  QUOTE_KIND_OPTIONS,
  QUOTE_STATUSES,
  Quote,
  quoteTitle,
} from '@marketplace/entities/quote/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load quotes, and what is worth knowing about each. */
export const quoteData = recordData<Quote>({
  loader: QuoteLoader,
  repository: QuoteRepository,
  label: 'Quote',
  failed: 'We couldn’t load the quotes',
  titleOf: quoteTitle,
  sort: 'total',
  statuses: QUOTE_STATUSES,
  choices: { status: QUOTE_STATUSES, kind: QUOTE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'total', label: 'Total', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
