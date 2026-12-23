import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { BankTransaction } from './bank-transaction';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_BANK_TRANSACTION_SORT = '-bookedAt';

/** The words one is found by. */
export function bankTransactionWords(bankTransaction: BankTransaction): string {
  return [
    bankTransaction.counterparty,
    bankTransaction.purpose,
    bankTransaction.reference,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBankTransactions(
  bankTransactions: readonly BankTransaction[],
  {
    text = '',
    sort = STANDARD_BANK_TRANSACTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<BankTransaction> {
  const { items, total } = searchWithin(
    bankTransactions,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: bankTransactionWords,
      values: (bankTransaction) => ({ ...bankTransaction }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
