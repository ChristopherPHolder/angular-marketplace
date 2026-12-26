import { pagesOf } from '@marketplace/core/kinds/feature';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { ROUTE_VIEWS } from '@marketplace/entities/route/ui';

/** Bringing rentals to people and fetching them again. */
export const routes = pagesOf(
  {
    domain: 'rentals/delivery-runs',
    access: 'signed-in',
    store: DeliveryRunsStore,
    views: ROUTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rental-deliveries',
      title: 'Rental deliveries',
      intro: 'The runs planned for delivery and pickup.',
    },
    {
      page: 'detail',
      name: 'rental-delivery',
      title: 'Rental delivery',
    },
    {
      page: 'create',
      name: 'schedule-a-delivery-run',
      title: 'Schedule a delivery run',
      intro: 'Put deliveries and pickups on one trip.',
      submit: 'Schedule the run',
      done: 'The run is planned.',
    },
    {
      page: 'overview',
      name: 'delivery-load',
      title: 'Delivery load',
      intro: 'How full the drivers and vans are this week.',
      notes: [
        {
          heading: 'Pair the trips',
          text: 'A van that delivers can fetch a return on the way back. Plan both at once.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-a-driver',
      title: 'Assign a driver',
      intro: 'Give a run to somebody who is free and may drive the van.',
      submit: 'Assign',
      done: 'The driver has the run.',
      steps: [
        {
          name: 'Assignment',
          schema: {
            fields: [
              {
                name: 'runName',
                label: 'Run name',
                type: 'text',
                required: true,
              },
              { name: 'driver', label: 'Driver', type: 'text', required: true },
              { name: 'vehiclePlate', label: 'Vehicle plate', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
