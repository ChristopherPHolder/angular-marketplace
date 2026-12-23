import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Ask for new photos” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ask for new photos',
    schema: {
      fields: [
        {
          name: 'listingPictureName',
          label: 'Listing or picture name',
          type: 'text',
          required: true,
        },
        {
          name: 'improve',
          label: 'What to improve',
          type: 'choice',
          required: true,
          options: toOptions([
            'Sharper',
            'Better light',
            'More sides',
            'Show the damage',
          ]),
        },
      ],
    },
  },
];
