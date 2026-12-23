import type { Catalog } from './catalog';
import type { CatalogStatus } from './catalog-options';

/** What to call one, in a list or a page title. */
export function catalogTitle(catalog: Catalog): string {
  return catalog.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CatalogStatus, readonly CatalogStatus[]>> = {
  draft: ['published', 'archived'],
  published: ['draft', 'archived'],
  archived: [],
};

const OPEN: readonly CatalogStatus[] = ['draft'];

export function nextCatalogStatuses({
  status,
}: Pick<Catalog, 'status'>): readonly CatalogStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCatalogBecome(
  { status }: Pick<Catalog, 'status'>,
  next: CatalogStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCatalogOpen({ status }: Pick<Catalog, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function catalogProblem({
  status,
  listingIds,
}: Pick<Catalog, 'status' | 'listingIds'>): string | undefined {
  return status === 'published' && !listingIds.length
    ? 'Put something in it first'
    : undefined;
}
