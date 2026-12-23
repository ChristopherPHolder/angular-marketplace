import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { InstalledApp } from './installed-app';

/** From the start, unless asked otherwise. */
export const STANDARD_INSTALLED_APP_SORT = 'installedAt';

/** The words one is found by. */
export function installedAppWords(installedApp: InstalledApp): string {
  return [installedApp.appName, installedApp.installedByName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectInstalledApps(
  installedApps: readonly InstalledApp[],
  {
    text = '',
    sort = STANDARD_INSTALLED_APP_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<InstalledApp> {
  const { items, total } = searchWithin(
    installedApps,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: installedAppWords,
      values: (installedApp) => ({ ...installedApp }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
