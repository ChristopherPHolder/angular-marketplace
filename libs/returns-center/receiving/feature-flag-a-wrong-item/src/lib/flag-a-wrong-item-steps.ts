import { FormStep } from '@marketplace/core/forms/util';

/** What “Flag a wrong item” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Flag a wrong item',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'wasInside',
          label: 'What was inside',
          type: 'long-text',
          required: true,
        },
        { name: 'picturesTaken', label: 'Pictures taken', type: 'yes-no' },
      ],
    },
  },
];
