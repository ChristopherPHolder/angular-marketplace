import { ListRequest, Page } from './data-source';

/** More than this no server gives at once. */
const AT_ONCE = 100;

/**
 * Everything a list has, page after page, for what can't be asked in one: to
 * count, or to offer what was used before. Say how much is enough.
 *
 * ```ts
 * const articles = await wholeList((request) => this.articles.list(request), 400);
 * ```
 */
export async function wholeList<T>(
  list: (request: ListRequest) => Promise<Page<T>>,
  most: number,
): Promise<readonly T[]> {
  const { items, total } = await list({ page: 1, pageSize: AT_ONCE });
  const pages = Math.ceil(Math.min(total, most) / AT_ONCE);
  const others = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, index) =>
      list({ page: index + 2, pageSize: AT_ONCE }),
    ),
  );
  return [...items, ...others.flatMap((page) => page.items)].slice(0, most);
}
