import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { App } from './app';

/** From the start, unless asked otherwise. */
export const STANDARD_APP_SORT = 'name';

/** The words one is found by. */
export function appWords(app: App): string {
  return [app.name, app.summary, app.developerName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectApps(
  apps: readonly App[],
  {
    text = '',
    sort = STANDARD_APP_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<App> {
  const { items, total } = searchWithin(
    apps,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: appWords, values: (app) => ({ ...app }), pageSize },
  );
  return { items, total, page, pageSize };
}
