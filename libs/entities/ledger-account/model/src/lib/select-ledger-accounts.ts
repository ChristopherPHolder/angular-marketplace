import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { LedgerAccount } from './ledger-account';

/** From the start, unless asked otherwise. */
export const STANDARD_LEDGER_ACCOUNT_SORT = 'code';

/** The words one is found by. */
export function ledgerAccountWords(ledgerAccount: LedgerAccount): string {
  return [ledgerAccount.code, ledgerAccount.name, ledgerAccount.note]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectLedgerAccounts(
  ledgerAccounts: readonly LedgerAccount[],
  {
    text = '',
    sort = STANDARD_LEDGER_ACCOUNT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<LedgerAccount> {
  const { items, total } = searchWithin(
    ledgerAccounts,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: ledgerAccountWords,
      values: (ledgerAccount) => ({ ...ledgerAccount }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
