import { pagesOf } from '@marketplace/core/kinds/feature';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import { ADDRESS_VIEWS } from '@marketplace/entities/address/ui';

/** Places where goods are dropped off. */
export const routes = pagesOf(
  {
    domain: 'procurement/delivery-points',
    access: 'signed-in',
    store: DeliveryPointsStore,
    views: ADDRESS_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delivery-points',
      title: 'Delivery points',
      intro: 'Docks, desks and depots where your company receives.',
    },
    {
      page: 'detail',
      name: 'delivery-point',
      title: 'Delivery point',
    },
    {
      page: 'create',
      name: 'add-a-delivery-point',
      title: 'Add a delivery point',
      intro: 'Somewhere new to receive goods.',
      submit: 'Add it',
      done: 'The delivery point is ready to use.',
    },
    {
      page: 'overview',
      name: 'delivery-point-usage',
      title: 'Delivery point usage',
      intro: 'Which points get the most deliveries.',
      notes: [
        {
          heading: 'Spread the load',
          text: 'A crowded dock keeps drivers waiting and costs you.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'book-a-delivery-slot',
      title: 'Book a delivery slot',
      intro: 'Reserve a time at the dock before the truck sets off.',
      submit: 'Book the slot',
      done: 'The slot is yours. The carrier is told.',
      steps: [
        {
          name: 'Slot',
          schema: {
            fields: [
              {
                name: 'deliveryPoint',
                label: 'Delivery point',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              { name: 'time', label: 'Time', type: 'time', required: true },
              {
                name: 'pallets',
                label: 'Pallets',
                type: 'number',
                min: 1,
                max: 60,
              },
            ],
          },
        },
      ],
    },
  ],
);
