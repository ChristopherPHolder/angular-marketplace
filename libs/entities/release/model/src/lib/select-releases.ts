import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Release } from './release';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_RELEASE_SORT = '-plannedAt';

/** The words one is found by. */
export function releaseWords(release: Release): string {
  return [release.name, release.notes, release.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectReleases(
  releases: readonly Release[],
  {
    text = '',
    sort = STANDARD_RELEASE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Release> {
  const { items, total } = searchWithin(
    releases,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: releaseWords, values: (release) => ({ ...release }), pageSize },
  );
  return { items, total, page, pageSize };
}
