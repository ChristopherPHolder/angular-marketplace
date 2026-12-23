import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Verify an action” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Verify an action',
    schema: {
      fields: [
        {
          name: 'actionTitle',
          label: 'Action title',
          type: 'text',
          required: true,
        },
        {
          name: 'didFaultReturn',
          label: 'Did the fault return?',
          type: 'choice',
          required: true,
          options: toOptions(['No', 'Once', 'Often']),
        },
        { name: 'evidence', label: 'Evidence', type: 'long-text' },
      ],
    },
  },
];
