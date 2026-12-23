import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Route } from './route';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_ROUTE_SORT = '-startsAt';

/** The words one is found by. */
export function routeWords(route: Route): string {
  return [route.name, route.vehicleName, route.userName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRoutes(
  routes: readonly Route[],
  {
    text = '',
    sort = STANDARD_ROUTE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Route> {
  const { items, total } = searchWithin(
    routes,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: routeWords, values: (route) => ({ ...route }), pageSize },
  );
  return { items, total, page, pageSize };
}
