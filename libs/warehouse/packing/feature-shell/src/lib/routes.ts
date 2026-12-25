import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PackingStore } from '@marketplace/warehouse/packing/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Putting goods into parcels. */
export const routes = pagesOf(
  {
    domain: 'warehouse/packing',
    access: 'permission',
    store: PackingStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'orders-to-pack',
      title: 'Orders to pack',
      intro: 'Paid and waiting for a box.',
      always: { status: 'paid' },
    },
    {
      page: 'ask',
      name: 'pack-an-order',
      title: 'Pack an order',
      intro: 'Check every line before you close the box.',
      submit: 'Close the parcel',
      done: 'Packed. The label is ready to print.',
      about: 'order',
      steps: [
        {
          name: 'Parcel',
          schema: {
            fields: [
              {
                name: 'box',
                label: 'Box',
                type: 'choice',
                required: true,
                options: toOptions(['Small', 'Medium', 'Large', 'Pallet']),
              },
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                required: true,
                min: 0,
                max: 800,
              },
              {
                name: 'numberParcels',
                label: 'Number of parcels',
                type: 'number',
                required: true,
                min: 1,
                max: 20,
              },
            ],
          },
        },
        {
          name: 'Extras',
          schema: {
            fields: [
              { name: 'fragile', label: 'Fragile', type: 'yes-no' },
              {
                name: 'noteCarrier',
                label: 'A note for the carrier',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
