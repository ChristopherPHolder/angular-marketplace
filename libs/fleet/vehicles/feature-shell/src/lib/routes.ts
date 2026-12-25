import { pagesOf } from '@marketplace/core/kinds/feature';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { VEHICLE_VIEWS } from '@marketplace/entities/vehicle/ui';

/** Your vans, trucks and bikes. */
export const routes = pagesOf(
  {
    domain: 'fleet/vehicles',
    access: 'permission',
    store: VehiclesStore,
    views: VEHICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'vehicles',
      title: 'Vehicles',
      intro: 'Everything with wheels, and when each has to be inspected.',
    },
    {
      page: 'detail',
      name: 'vehicle',
      title: 'Vehicle',
    },
    {
      page: 'create',
      name: 'add-a-vehicle',
      title: 'Add a vehicle',
      intro: 'Take the figures from the registration papers.',
      submit: 'Add it',
      done: 'Added. You can put it on a round now.',
    },
  ],
);
