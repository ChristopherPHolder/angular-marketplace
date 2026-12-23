import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a fallback” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a fallback',
    schema: {
      fields: [
        { name: 'page', label: 'Page', type: 'text', required: true },
        { name: 'block', label: 'Block', type: 'text', required: true },
        {
          name: 'defaultText',
          label: 'Default text',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
