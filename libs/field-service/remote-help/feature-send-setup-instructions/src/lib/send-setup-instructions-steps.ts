import { FormStep } from '@marketplace/core/forms/util';

/** What “Send setup instructions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Send setup instructions',
    schema: {
      fields: [
        {
          name: 'recipient',
          label: 'Recipient',
          type: 'email',
          required: true,
        },
        {
          name: 'productSetUp',
          label: 'Product to set up',
          type: 'text',
          required: true,
        },
        { name: 'extraHints', label: 'Extra hints', type: 'long-text' },
      ],
    },
  },
];
