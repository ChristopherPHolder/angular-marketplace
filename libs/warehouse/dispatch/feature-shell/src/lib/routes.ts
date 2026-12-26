import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DispatchStore } from '@marketplace/warehouse/dispatch/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Handing parcels to whoever takes them. */
export const routes = pagesOf(
  {
    domain: 'warehouse/dispatch',
    access: 'permission',
    store: DispatchStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'loading-dock',
      title: 'Loading dock',
      intro: 'What stands ready, which carrier comes next, and what is late.',
    },
    {
      page: 'ask',
      name: 'hand-over-to-a-carrier',
      title: 'Hand over to a carrier',
      intro: 'Count the parcels together with the driver.',
      submit: 'Hand them over',
      done: 'Handed over. Buyers can follow their parcels now.',
      steps: [
        {
          name: 'Who takes them',
          schema: {
            fields: [
              {
                name: 'carrier',
                label: 'Carrier',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Swift Parcel',
                  'Heavy Haul',
                  'Bike Courier',
                  'Our own van',
                ]),
              },
              {
                name: 'driversName',
                label: 'Driver’s name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'parcelsHandedOver',
                label: 'Parcels handed over',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
              {
                name: 'signedByDriver',
                label: 'Signed by the driver',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
