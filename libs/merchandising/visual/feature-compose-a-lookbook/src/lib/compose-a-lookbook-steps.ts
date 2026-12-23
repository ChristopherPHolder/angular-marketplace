import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Compose a lookbook” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lookbook',
    schema: {
      fields: [
        {
          name: 'titleLookbook',
          label: 'Title of the lookbook',
          type: 'text',
          required: true,
        },
        {
          name: 'mood',
          label: 'Mood',
          type: 'choice',
          required: true,
          options: toOptions(['Calm', 'Bold', 'Outdoor', 'Festive']),
        },
      ],
    },
  },
  {
    name: 'Pictures',
    schema: {
      fields: [
        {
          name: 'pictureNumbers',
          label: 'Picture numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'openingLine', label: 'Opening line', type: 'long-text' },
      ],
    },
  },
];
