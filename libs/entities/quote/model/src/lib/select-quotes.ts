import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Quote } from './quote';

/** From the start, unless asked otherwise. */
export const STANDARD_QUOTE_SORT = 'total';

/** The words one is found by. */
export function quoteWords(quote: Quote): string {
  return [quote.title, quote.provider, quote.conditions]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectQuotes(
  quotes: readonly Quote[],
  {
    text = '',
    sort = STANDARD_QUOTE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Quote> {
  const { items, total } = searchWithin(
    quotes,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: quoteWords, values: (quote) => ({ ...quote }), pageSize },
  );
  return { items, total, page, pageSize };
}
