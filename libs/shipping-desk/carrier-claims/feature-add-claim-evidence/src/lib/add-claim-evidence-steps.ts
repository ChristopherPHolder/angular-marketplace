import { FormStep } from '@marketplace/core/forms/util';

/** What “Add claim evidence” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add claim evidence',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'linkFiles',
          label: 'Link to the files',
          type: 'link',
          required: true,
        },
        { name: 'theyShow', label: 'What they show', type: 'long-text' },
      ],
    },
  },
];
