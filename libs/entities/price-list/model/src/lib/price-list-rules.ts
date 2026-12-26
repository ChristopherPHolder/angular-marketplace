import type { PriceList } from './price-list';

/** Why it can't be like this. */
export function priceListProblem({
  status,
  entries,
}: Pick<PriceList, 'status' | 'entries'>): string | undefined {
  return status === 'active' && !entries.length
    ? 'Add a price first'
    : undefined;
}
