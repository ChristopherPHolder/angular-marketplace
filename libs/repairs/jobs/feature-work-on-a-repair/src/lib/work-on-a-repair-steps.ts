import { FormStep } from '@marketplace/core/forms/util';

/** What “Work on a repair” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Work on a repair',
    schema: {
      fields: [
        { name: 'fault', label: 'What is wrong', type: 'text', required: true },
        { name: 'diagnosis', label: 'What we found', type: 'long-text' },
        { name: 'warranty', label: 'Under warranty', type: 'yes-no' },
        { name: 'estimate', label: 'Estimate', type: 'number', min: 0 },
        { name: 'cost', label: 'To pay', type: 'number', min: 0 },
        {
          name: 'promisedAt',
          label: 'Promised for',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
