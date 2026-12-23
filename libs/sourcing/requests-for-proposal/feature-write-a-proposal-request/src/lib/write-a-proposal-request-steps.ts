import { FormStep } from '@marketplace/core/forms/util';

/** What “Write a proposal request” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Brief',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'shouldBeDelivered',
          label: 'What should be delivered?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        { name: 'deadline', label: 'Deadline', type: 'date', required: true },
        {
          name: 'priceWeightPercent',
          label: 'Price weight in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'allowQuestions', label: 'Allow questions', type: 'yes-no' },
      ],
    },
  },
];
