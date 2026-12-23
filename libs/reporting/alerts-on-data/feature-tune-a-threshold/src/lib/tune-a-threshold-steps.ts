import { FormStep } from '@marketplace/core/forms/util';

/** What “Tune a threshold” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Tune a threshold',
    schema: {
      fields: [
        {
          name: 'alertName',
          label: 'Alert name',
          type: 'text',
          required: true,
        },
        {
          name: 'newLimit',
          label: 'New limit',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000000,
        },
        {
          name: 'stayQuietHours',
          label: 'Stay quiet for hours after firing',
          type: 'number',
          min: 0,
          max: 168,
        },
      ],
    },
  },
];
