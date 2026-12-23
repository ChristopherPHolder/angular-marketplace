import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assign an assessor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Job',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        { name: 'assessor', label: 'Assessor', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Visit',
    schema: {
      fields: [
        { name: 'wantedDay', label: 'Wanted day', type: 'date' },
        {
          name: 'how',
          label: 'How',
          type: 'choice',
          required: true,
          options: toOptions(['On site', 'By video', 'From pictures']),
        },
      ],
    },
  },
];
