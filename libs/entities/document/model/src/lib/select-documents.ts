import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Document } from './document';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_DOCUMENT_SORT = '-updatedAt';

/** The words one is found by. */
export function documentWords(document: Document): string {
  return [
    document.title,
    document.number,
    document.summary,
    document.aboutName,
    document.ownerName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectDocuments(
  documents: readonly Document[],
  {
    text = '',
    sort = STANDARD_DOCUMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Document> {
  const { items, total } = searchWithin(
    documents,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: documentWords, values: (document) => ({ ...document }), pageSize },
  );
  return { items, total, page, pageSize };
}
