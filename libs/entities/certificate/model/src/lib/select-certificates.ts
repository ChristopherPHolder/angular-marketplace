import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Certificate } from './certificate';

/** From the start, unless asked otherwise. */
export const STANDARD_CERTIFICATE_SORT = 'expiresAt';

/** The words one is found by. */
export function certificateWords(certificate: Certificate): string {
  return [
    certificate.title,
    certificate.holder,
    certificate.issuer,
    certificate.companyName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCertificates(
  certificates: readonly Certificate[],
  {
    text = '',
    sort = STANDARD_CERTIFICATE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Certificate> {
  const { items, total } = searchWithin(
    certificates,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: certificateWords,
      values: (certificate) => ({ ...certificate }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
