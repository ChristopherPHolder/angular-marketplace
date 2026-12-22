import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { User } from './user';

/** From the start, unless asked otherwise. */
export const STANDARD_USER_SORT = 'name';

/** The words one is found by. */
export function userWords(user: User): string {
  return [user.name, user.email, user.city].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectUsers(
  users: readonly User[],
  {
    text = '',
    sort = STANDARD_USER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<User> {
  const { items, total } = searchWithin(
    users,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: userWords, values: (user) => ({ ...user }), pageSize },
  );
  return { items, total, page, pageSize };
}
