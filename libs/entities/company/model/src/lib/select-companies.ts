import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Company } from './company';

/** From the start, unless asked otherwise. */
export const STANDARD_COMPANY_SORT = 'name';

/** The words one is found by. */
export function companyWords(company: Company): string {
  return [company.name, company.number, company.city, company.contactName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCompanies(
  companies: readonly Company[],
  {
    text = '',
    sort = STANDARD_COMPANY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Company> {
  const { items, total } = searchWithin(
    companies,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: companyWords, values: (company) => ({ ...company }), pageSize },
  );
  return { items, total, page, pageSize };
}
