import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Award a badge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Award',
    schema: {
      fields: [
        {
          name: 'memberEMail',
          label: 'Member e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'badge',
          label: 'Badge',
          type: 'choice',
          required: true,
          options: toOptions([
            'First sale',
            'Helpful reviewer',
            'Early bird',
            'Neighbour',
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
          name: 'fewWordsThem',
          label: 'A few words for them',
          type: 'long-text',
        },
      ],
    },
  },
];
