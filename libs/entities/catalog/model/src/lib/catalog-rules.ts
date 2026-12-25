import type { Catalog } from './catalog';

/** Why it can't be like this. */
export function catalogProblem({
  status,
  listingIds,
}: Pick<Catalog, 'status' | 'listingIds'>): string | undefined {
  return status === 'published' && !listingIds.length
    ? 'Put something in it first'
    : undefined;
}
