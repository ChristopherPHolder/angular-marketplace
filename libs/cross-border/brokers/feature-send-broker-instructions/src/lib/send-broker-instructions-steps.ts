import { FormStep } from '@marketplace/core/forms/util';

/** What “Send broker instructions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Send broker instructions',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'instruction',
          label: 'Instruction',
          type: 'long-text',
          required: true,
        },
        { name: 'urgent', label: 'Urgent', type: 'yes-no' },
      ],
    },
  },
];
