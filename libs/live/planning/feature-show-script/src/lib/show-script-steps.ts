import { FormStep } from '@marketplace/core/forms/util';

/** What “Show script” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Opening',
    schema: {
      fields: [
        {
          name: 'greetThem',
          label: 'How you greet them',
          type: 'long-text',
          required: true,
        },
        {
          name: 'minutes',
          label: 'Minutes for it',
          type: 'number',
          min: 1,
          max: 15,
        },
      ],
    },
  },
  {
    name: 'Offers',
    schema: {
      fields: [
        {
          name: 'listingsOrderOne',
          label: 'Listings in order, one for each line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'questionAskAudience',
          label: 'A question to ask the audience',
          type: 'text',
        },
      ],
    },
  },
  {
    name: 'Ending',
    schema: {
      fields: [
        { name: 'sayEnd', label: 'What you say at the end', type: 'long-text' },
      ],
    },
  },
];
