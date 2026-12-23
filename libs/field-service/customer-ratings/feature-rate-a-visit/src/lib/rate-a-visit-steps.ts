import { FormStep } from '@marketplace/core/forms/util';

/** What “Rate a visit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rate a visit',
    schema: {
      fields: [
        {
          name: 'visitMean',
          label: 'Visit you mean',
          type: 'text',
          required: true,
        },
        {
          name: 'stars',
          label: 'Stars',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        {
          name: 'wentWellBadly',
          label: 'What went well or badly',
          type: 'long-text',
        },
      ],
    },
  },
];
