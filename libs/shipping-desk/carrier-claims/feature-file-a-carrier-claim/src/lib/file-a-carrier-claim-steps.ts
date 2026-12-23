import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “File a carrier claim” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Claim',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'happened',
          label: 'What happened',
          type: 'choice',
          required: true,
          options: toOptions(['Lost', 'Damaged', 'Late', 'Stolen']),
        },
      ],
    },
  },
  {
    name: 'Value',
    schema: {
      fields: [
        {
          name: 'valueClaimed',
          label: 'Value claimed',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        { name: 'description', label: 'Description', type: 'long-text' },
      ],
    },
  },
];
