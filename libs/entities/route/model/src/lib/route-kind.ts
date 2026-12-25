import { describeKind } from '@marketplace/core/kinds/util';

import type { Route } from './route';
import { ROUTE_STATUSES, ROUTE_STOP_TASK_OPTIONS } from './route-options';

/** Everything the shared views, pages, stores and sources know about rounds. */
export const ROUTE_KIND = describeKind<Route>({
  name: 'route',
  plural: 'routes',
  label: 'Round',
  labelMany: 'Rounds',
  icon: 'map-pin',
  title: 'name',
  sort: '-startsAt',
  search: ['name', 'vehicleName', 'userName'],
  statuses: ROUTE_STATUSES,
  way: ['planned', 'driving', 'finished'],
  look: {
    subtitle: 'userName',
    facts: ['vehicleName', 'distance', 'startsAt'],
    moment: 'startsAt',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'vehicleId',
      label: 'Vehicle',
      kind: 'reference',
      optional: true,
      to: 'vehicle',
      nameField: 'vehicleName',
    },
    {
      name: 'userId',
      label: 'Driver',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'startsAt', label: 'Leaves', kind: 'date' },
    { name: 'distance', label: 'Distance', kind: 'number', unit: 'kilometer' },
    {
      name: 'stops',
      label: 'Stops',
      kind: 'items',
      fields: [
        { name: 'address', label: 'Address', kind: 'text' },
        {
          name: 'task',
          label: 'What to do',
          kind: 'choice',
          options: ROUTE_STOP_TASK_OPTIONS,
        },
        { name: 'done', label: 'Done', kind: 'flag' },
      ],
    },
  ],
});
