import { FormStep } from '@marketplace/core/forms/util';

/** What “Take in a consignment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'What it is', type: 'text', required: true },
        {
          name: 'description',
          label: 'Description',
          type: 'long-text',
          required: true,
        },
        {
          name: 'pieces',
          label: 'Pieces',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'estimate',
          label: 'Estimate',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'reserve', label: 'Not below', type: 'number', min: 0 },
        {
          name: 'commission',
          label: 'Our share',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
      ],
    },
  },
];
