import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Translate an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          required: true,
          options: toOptions(['German', 'French', 'Spanish', 'Italian']),
        },
      ],
    },
  },
  {
    name: 'Texts',
    schema: {
      fields: [
        {
          name: 'translatedName',
          label: 'Translated name',
          type: 'text',
          required: true,
        },
        {
          name: 'translatedDescription',
          label: 'Translated description',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
