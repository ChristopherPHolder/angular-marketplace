import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Hand over to a carrier” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
];
