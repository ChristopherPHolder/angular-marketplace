import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Combine audiences” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Groups',
    schema: {
      fields: [
        {
          name: 'firstAudience',
          label: 'First audience',
          type: 'text',
          required: true,
        },
        {
          name: 'secondAudience',
          label: 'Second audience',
          type: 'text',
          required: true,
        },
        {
          name: 'how',
          label: 'How',
          type: 'choice',
          required: true,
          options: toOptions([
            'Either of them',
            'Both of them',
            'First without second',
          ]),
        },
      ],
    },
  },
  {
    name: 'Result',
    schema: {
      fields: [
        {
          name: 'nameNewAudience',
          label: 'Name of the new audience',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
