import { KindViews } from '@marketplace/core/kinds/util';
import { Route, ROUTE_KIND } from '@marketplace/entities/route/model';
import { RouteHighlight } from './route-highlight/route-highlight';

/** What only rounds have, for the views and pages that all kinds share. */
export const ROUTE_VIEWS: KindViews<Route> = {
  kind: ROUTE_KIND,
  highlight: RouteHighlight,
};
