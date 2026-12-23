import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask for access” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Access',
    schema: {
      fields: [
        {
          name: 'roleSystem',
          label: 'Role or system',
          type: 'text',
          required: true,
        },
        { name: 'neededUntil', label: 'Needed until', type: 'date' },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'need',
          label: 'What you need it for',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
