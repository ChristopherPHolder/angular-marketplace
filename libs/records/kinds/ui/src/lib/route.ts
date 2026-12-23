import {
  RouteCard,
  RouteHighlight,
  RouteInspector,
  RouteLabel,
  RouteRow,
  RouteTile,
  RouteWays,
} from '@marketplace/entities/route/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws rounds. */
export const routeViews: RecordViews = {
  input: 'route',
  inputs: 'routes',
  ways: RouteWays,
  row: RouteRow,
  card: RouteCard,
  label: RouteLabel,
  inspector: RouteInspector,
  looks: [RouteLabel, RouteHighlight, RouteCard, RouteTile],
};
