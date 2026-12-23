import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a journey step” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a journey step',
    schema: {
      fields: [
        {
          name: 'journeyName',
          label: 'Journey name',
          type: 'text',
          required: true,
        },
        {
          name: 'shownAs',
          label: 'Shown as',
          type: 'choice',
          required: true,
          options: toOptions(['Banner', 'Hint', 'Offer', 'Message']),
        },
        {
          name: 'afterManyDays',
          label: 'After how many days',
          type: 'number',
          min: 0,
          max: 90,
        },
        { name: 'text', label: 'Text', type: 'long-text', required: true },
      ],
    },
  },
];
