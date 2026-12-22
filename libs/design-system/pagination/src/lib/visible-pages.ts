/** A page to link to, or a gap where pages were left out. */
export type PageOrGap = number | 'gap';

/**
 * The first and last page, and the current one with its neighbors.
 * A gap never hides just one page: showing that page takes the same room.
 */
export function visiblePages(
  current: number,
  count: number,
  neighbors: number,
): PageOrGap[] {
  const pages: PageOrGap[] = [];
  let previous = 0;
  for (let page = 1; page <= count; page++) {
    const isShown =
      page === 1 || page === count || Math.abs(page - current) <= neighbors;
    if (!isShown) continue;
    if (page - previous === 3) pages.push(previous + 1, previous + 2);
    else if (page - previous === 2) pages.push(previous + 1);
    else if (page - previous > 3) pages.push('gap');
    pages.push(page);
    previous = page;
  }
  return pages;
}
