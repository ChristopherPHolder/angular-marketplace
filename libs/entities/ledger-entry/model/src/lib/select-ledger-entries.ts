import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { LedgerEntry } from './ledger-entry';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_LEDGER_ENTRY_SORT = '-bookedOn';

/** The words one is found by. */
export function ledgerEntryWords(ledgerEntry: LedgerEntry): string {
  return [ledgerEntry.text, ledgerEntry.receipt, ledgerEntry.accountName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectLedgerEntries(
  ledgerEntries: readonly LedgerEntry[],
  {
    text = '',
    sort = STANDARD_LEDGER_ENTRY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<LedgerEntry> {
  const { items, total } = searchWithin(
    ledgerEntries,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: ledgerEntryWords,
      values: (ledgerEntry) => ({ ...ledgerEntry }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
