import { FormStep } from '@marketplace/core/forms/util';

/** What “Grant a level” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Grant a level',
    schema: {
      fields: [
        {
          name: 'memberEMail',
          label: 'Member e-mail',
          type: 'text',
          required: true,
        },
        { name: 'level', label: 'Level', type: 'text', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
