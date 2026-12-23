import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Website widget builder” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'shouldShow',
          label: 'What should it show?',
          type: 'choice',
          required: true,
          options: toOptions(['Newest listings', 'One listing', 'My rating']),
        },
        { name: 'many', label: 'How many', type: 'number', min: 1, max: 12 },
      ],
    },
  },
  {
    name: 'Look',
    schema: {
      fields: [
        {
          name: 'widthPixels',
          label: 'Width in pixels',
          type: 'number',
          min: 200,
          max: 1200,
        },
        {
          name: 'colours',
          label: 'Colours',
          type: 'choice',
          options: toOptions(['Like your website', 'Light', 'Dark']),
        },
        {
          name: 'addressWebsite',
          label: 'Address of your website',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
