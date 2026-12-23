import { FormStep } from '@marketplace/core/forms/util';

/** What “End a delegation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'End a delegation',
    schema: {
      fields: [
        { name: 'stand', label: 'Stand-in', type: 'text', required: true },
        {
          name: 'lastDayCover',
          label: 'Last day of cover',
          type: 'date',
          required: true,
        },
        { name: 'tellThem', label: 'Tell them', type: 'yes-no' },
      ],
    },
  },
];
