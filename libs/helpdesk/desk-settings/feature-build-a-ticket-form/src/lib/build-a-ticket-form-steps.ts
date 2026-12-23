import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build a ticket form” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build a ticket form',
    schema: {
      fields: [
        {
          name: 'formTitle',
          label: 'Form title',
          type: 'text',
          required: true,
        },
        {
          name: 'whichTopic',
          label: 'For which topic?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Account',
            'Order',
            'Payment',
            'Listing',
            'Other',
          ]),
        },
        {
          name: 'questionsOnePer',
          label: 'Questions, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
