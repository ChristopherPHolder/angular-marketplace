import { FormStep } from '@marketplace/core/forms/util';

/** What “Approve project hours” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approve project hours',
    schema: {
      fields: [
        {
          name: 'personWhoseWeek',
          label: 'Person whose week it is',
          type: 'text',
          required: true,
        },
        {
          name: 'weekStarting',
          label: 'Week starting',
          type: 'date',
          required: true,
        },
        { name: 'remarks', label: 'Remarks', type: 'long-text' },
      ],
    },
  },
];
