import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Form } from './form';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_FORM_SORT = '-updatedAt';

/** The words one is found by. */
export function formWords(form: Form): string {
  return [form.name, form.intro].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectForms(
  forms: readonly Form[],
  {
    text = '',
    sort = STANDARD_FORM_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Form> {
  const { items, total } = searchWithin(
    forms,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: formWords, values: (form) => ({ ...form }), pageSize },
  );
  return { items, total, page, pageSize };
}
