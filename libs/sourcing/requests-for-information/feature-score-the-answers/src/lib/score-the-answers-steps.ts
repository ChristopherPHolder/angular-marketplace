import { FormStep } from '@marketplace/core/forms/util';

/** What “Score the answers” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Score the answers',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'capability',
          label: 'Capability',
          type: 'number',
          required: true,
          min: 1,
          max: 10,
        },
        {
          name: 'experience',
          label: 'Experience',
          type: 'number',
          required: true,
          min: 1,
          max: 10,
        },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
