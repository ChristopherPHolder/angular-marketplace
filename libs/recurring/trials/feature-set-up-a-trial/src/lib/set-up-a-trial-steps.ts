import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up a trial” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set up a trial',
    schema: {
      fields: [
        {
          name: 'lengthDays',
          label: 'Length in days',
          type: 'number',
          required: true,
          min: 3,
          max: 90,
        },
        {
          name: 'askCardSign',
          label: 'Ask for a card at sign-up',
          type: 'yes-no',
        },
        {
          name: 'remindDaysBefore',
          label: 'Remind days before end',
          type: 'number',
          min: 1,
          max: 14,
        },
      ],
    },
  },
];
