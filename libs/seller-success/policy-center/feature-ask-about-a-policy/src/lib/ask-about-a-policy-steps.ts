import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask about a policy” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ask about a policy',
    schema: {
      fields: [
        { name: 'policy', label: 'Policy', type: 'text', required: true },
        {
          name: 'question',
          label: 'Your question',
          type: 'long-text',
          required: true,
        },
        { name: 'productConcerns', label: 'Product it concerns', type: 'link' },
      ],
    },
  },
];
