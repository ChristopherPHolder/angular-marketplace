import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Bulk decide reports” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reports',
    schema: {
      fields: [
        {
          name: 'reportNumbers',
          label: 'Report numbers',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Decision',
    schema: {
      fields: [
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Take it down', 'Dismiss', 'Keep watching']),
        },
        {
          name: 'reasonGivenReporters',
          label: 'Reason given to reporters',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
