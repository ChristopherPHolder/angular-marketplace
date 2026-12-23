import { FormStep } from '@marketplace/core/forms/util';

/** What “Silence an alert” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Silence an alert',
    schema: {
      fields: [
        {
          name: 'alertName',
          label: 'Alert name',
          type: 'text',
          required: true,
        },
        { name: 'until', label: 'Until', type: 'date', required: true },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
