import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Search by photo” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Search by photo',
    schema: {
      fields: [
        {
          name: 'linkPhoto',
          label: 'Link to the photo',
          type: 'link',
          required: true,
        },
        { name: 'shows', label: 'What it shows', type: 'text' },
        {
          name: 'mattersMost',
          label: 'What matters most',
          type: 'choice',
          options: toOptions(['Shape', 'Colour', 'Material', 'All of it']),
        },
      ],
    },
  },
];
