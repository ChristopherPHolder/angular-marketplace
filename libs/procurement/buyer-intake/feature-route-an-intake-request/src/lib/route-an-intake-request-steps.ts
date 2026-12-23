import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Route an intake request” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Route an intake request',
    schema: {
      fields: [
        {
          name: 'requestNumber',
          label: 'Request number',
          type: 'text',
          required: true,
        },
        {
          name: 'send',
          label: 'Send to',
          type: 'choice',
          required: true,
          options: toOptions(['Category buyer', 'Legal', 'IT', 'Finance']),
        },
        { name: 'urgent', label: 'Urgent', type: 'yes-no' },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
