import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Consignment } from './consignment';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_CONSIGNMENT_SORT = '-receivedAt';

/** The words one is found by. */
export function consignmentWords(consignment: Consignment): string {
  return [consignment.title, consignment.description, consignment.consignorName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectConsignments(
  consignments: readonly Consignment[],
  {
    text = '',
    sort = STANDARD_CONSIGNMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Consignment> {
  const { items, total } = searchWithin(
    consignments,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: consignmentWords,
      values: (consignment) => ({ ...consignment }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
