import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Close the month” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Month',
    schema: {
      fields: [
        {
          name: 'whichMonth',
          label: 'Which month?',
          type: 'choice',
          required: true,
          options: toOptions([
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
          ]),
        },
      ],
    },
  },
  {
    name: 'Checks',
    schema: {
      fields: [
        {
          name: 'bankMatched',
          label: 'The bank is matched',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'draftsArePosted',
          label: 'Drafts are posted',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'anythingRemember',
          label: 'Anything to remember',
          type: 'long-text',
        },
      ],
    },
  },
];
