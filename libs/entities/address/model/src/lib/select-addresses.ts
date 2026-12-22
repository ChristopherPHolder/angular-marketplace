import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Address } from './address';

/** From the start, unless asked otherwise. */
export const STANDARD_ADDRESS_SORT = 'label';

/** The words one is found by. */
export function addressWords(address: Address): string {
  return [
    address.label,
    address.recipient,
    address.street,
    address.postalCode,
    address.city,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectAddresses(
  addresses: readonly Address[],
  {
    text = '',
    sort = STANDARD_ADDRESS_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Address> {
  const { items, total } = searchWithin(
    addresses,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: addressWords, values: (address) => ({ ...address }), pageSize },
  );
  return { items, total, page, pageSize };
}
