import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import {
  ROUTE_STATUSES,
  Route,
  routeTitle,
} from '@marketplace/entities/route/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load rounds, and what is worth knowing about each. */
export const routeData = recordData<Route>({
  loader: RouteLoader,
  repository: RouteRepository,
  label: 'Round',
  failed: 'We couldn’t load the rounds',
  titleOf: routeTitle,
  sort: '-startsAt',
  statuses: ROUTE_STATUSES,
  choices: { status: ROUTE_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startsAt', label: 'Leaves', kind: 'date' },
    {
      name: 'distance',
      label: 'Distance',
      kind: 'number',
      measure: 'kilometer',
    },
  ],
});
