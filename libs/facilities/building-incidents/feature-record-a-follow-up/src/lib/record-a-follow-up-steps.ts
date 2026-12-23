import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a follow-up” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a follow-up',
    schema: {
      fields: [
        {
          name: 'incidentTitle',
          label: 'Incident title',
          type: 'text',
          required: true,
        },
        {
          name: 'actionTaken',
          label: 'Action taken',
          type: 'long-text',
          required: true,
        },
        { name: 'insurerInformed', label: 'Insurer informed', type: 'yes-no' },
      ],
    },
  },
];
