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
  return (await firstOf(list, most)).items;
}

/** So many of them as one page, also when it takes the server several. */
export async function firstOf<T>(
  list: (request: ListRequest) => Promise<Page<T>>,
  count: number,
): Promise<Page<T>> {
  const pageSize = Math.min(count, AT_ONCE);
  const first = await list({ page: 1, pageSize });
  const pages = Math.ceil(Math.min(first.total, count) / pageSize);
  const others = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, index) =>
      list({ page: index + 2, pageSize }),
    ),
  );
  const items = [first, ...others].flatMap((page) => page.items);
  return { ...first, items: items.slice(0, count) };
}
