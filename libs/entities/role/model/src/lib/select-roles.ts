import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Role } from './role';

/** From the start, unless asked otherwise. */
export const STANDARD_ROLE_SORT = 'name';

/** The words one is found by. */
export function roleWords(role: Role): string {
  return [role.name, role.description, role.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRoles(
  roles: readonly Role[],
  {
    text = '',
    sort = STANDARD_ROLE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Role> {
  const { items, total } = searchWithin(
    roles,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: roleWords, values: (role) => ({ ...role }), pageSize },
  );
  return { items, total, page, pageSize };
}
