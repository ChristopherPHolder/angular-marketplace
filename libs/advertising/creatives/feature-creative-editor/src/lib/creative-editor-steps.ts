import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Creative editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Creative editor',
    schema: {
      fields: [
        { name: 'headline', label: 'Headline', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'long-text' },
        {
          name: 'button',
          label: 'Button',
          type: 'choice',
          options: toOptions(['Have a look', 'Buy now', 'Ask the seller']),
        },
        {
          name: 'addressPicture',
          label: 'Address of the picture',
          type: 'link',
          required: true,
        },
        { name: 'shows', label: 'What it shows', type: 'text', required: true },
      ],
    },
  },
];
