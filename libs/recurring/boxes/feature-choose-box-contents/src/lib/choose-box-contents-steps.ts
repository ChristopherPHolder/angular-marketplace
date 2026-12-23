import { FormStep } from '@marketplace/core/forms/util';

/** What “Choose box contents” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Choose box contents',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'itemLeaveOut',
          label: 'Item to leave out',
          type: 'text',
          required: true,
        },
        { name: 'itemInstead', label: 'Item instead', type: 'text' },
        {
          name: 'dietaryOtherWishes',
          label: 'Dietary or other wishes',
          type: 'long-text',
        },
      ],
    },
  },
];
