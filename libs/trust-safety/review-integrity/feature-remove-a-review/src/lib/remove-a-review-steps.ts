import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Remove a review” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Review',
    schema: {
      fields: [
        {
          name: 'addressReview',
          label: 'Address of the review',
          type: 'link',
          required: true,
        },
        {
          name: 'ruleBroken',
          label: 'Rule broken',
          type: 'choice',
          required: true,
          options: toOptions([
            'Fake purchase',
            'Paid for',
            'Insulting',
            'Off topic',
          ]),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        {
          name: 'found',
          label: 'What you found',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
