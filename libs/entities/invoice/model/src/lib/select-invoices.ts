import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Invoice } from './invoice';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_INVOICE_SORT = '-issuedAt';

/** The words one is found by. */
export function invoiceWords(invoice: Invoice): string {
  return [invoice.number, invoice.recipient, invoice.orderName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectInvoices(
  invoices: readonly Invoice[],
  {
    text = '',
    sort = STANDARD_INVOICE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Invoice> {
  const { items, total } = searchWithin(
    invoices,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: invoiceWords, values: (invoice) => ({ ...invoice }), pageSize },
  );
  return { items, total, page, pageSize };
}
