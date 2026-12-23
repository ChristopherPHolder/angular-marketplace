import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Prepare a declaration” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Parcel',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'destinationCountry',
          label: 'Destination country',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'inside',
          label: 'What is inside',
          type: 'long-text',
          required: true,
        },
        {
          name: 'value',
          label: 'Value',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'purpose',
          label: 'Purpose',
          type: 'choice',
          required: true,
          options: toOptions(['Sale', 'Gift', 'Return', 'Sample']),
        },
      ],
    },
  },
];
