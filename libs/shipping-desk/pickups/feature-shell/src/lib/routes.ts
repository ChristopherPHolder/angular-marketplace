import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Carriers coming to collect. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/pickups',
    access: 'permission',
    store: PickupsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'carrier-pickups',
      title: 'Carrier pickups',
      intro: 'Booked collections, soonest first.',
    },
    {
      page: 'detail',
      name: 'carrier-pickup',
      title: 'Carrier pickup',
      views: SHIPMENT_VIEWS,
      one: 'shipment',
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'book-a-pickup',
      title: 'Book a pickup',
      intro: 'Somebody comes and takes the parcels.',
      submit: 'Book it',
      done: 'The carrier has confirmed the window.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'window',
                label: 'Window',
                type: 'choice',
                required: true,
                options: toOptions(['Morning', 'Afternoon', 'Late']),
              },
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'parcels',
                label: 'Parcels',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'location',
                label: 'Location',
                type: 'text',
                required: true,
              },
              {
                name: 'carrier',
                label: 'Carrier',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'pickup-reliability',
      title: 'Pickup reliability',
      intro: 'How often carriers came in their window.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'change-a-pickup-window',
      title: 'Change a pickup window',
      intro: 'When the dock isn’t ready.',
      submit: 'Change it',
      done: 'The new window is requested.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'pickupNumber',
                label: 'Pickup number',
                type: 'text',
                required: true,
              },
              {
                name: 'newDay',
                label: 'New day',
                type: 'date',
                required: true,
              },
              {
                name: 'newWindow',
                label: 'New window',
                type: 'choice',
                required: true,
                options: toOptions(['Morning', 'Afternoon', 'Late']),
              },
            ],
          },
        },
      ],
    },
  ],
);
