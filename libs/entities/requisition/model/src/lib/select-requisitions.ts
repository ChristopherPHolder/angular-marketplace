import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Requisition } from './requisition';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_REQUISITION_SORT = '-createdAt';

/** The words one is found by. */
export function requisitionWords(requisition: Requisition): string {
  return [
    requisition.title,
    requisition.requesterName,
    requisition.companyName,
    requisition.listingName,
    requisition.reason,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRequisitions(
  requisitions: readonly Requisition[],
  {
    text = '',
    sort = STANDARD_REQUISITION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Requisition> {
  const { items, total } = searchWithin(
    requisitions,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: requisitionWords,
      values: (requisition) => ({ ...requisition }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
