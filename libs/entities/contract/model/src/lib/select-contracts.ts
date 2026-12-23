import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Contract } from './contract';

/** From the start, unless asked otherwise. */
export const STANDARD_CONTRACT_SORT = 'endsAt';

/** The words one is found by. */
export function contractWords(contract: Contract): string {
  return [
    contract.title,
    contract.number,
    contract.companyName,
    contract.ownerName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectContracts(
  contracts: readonly Contract[],
  {
    text = '',
    sort = STANDARD_CONTRACT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Contract> {
  const { items, total } = searchWithin(
    contracts,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: contractWords, values: (contract) => ({ ...contract }), pageSize },
  );
  return { items, total, page, pageSize };
}
