import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pick a comparable item” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pick a comparable item',
    schema: {
      fields: [
        {
          name: 'itemBeingLaunched',
          label: 'Item being launched',
          type: 'text',
          required: true,
        },
        {
          name: 'olderItem',
          label: 'Older item',
          type: 'text',
          required: true,
        },
        {
          name: 'theyShare',
          label: 'What they share',
          type: 'choice',
          options: toOptions([
            'Price level',
            'Audience',
            'Season',
            'All of these',
          ]),
        },
      ],
    },
  },
];
