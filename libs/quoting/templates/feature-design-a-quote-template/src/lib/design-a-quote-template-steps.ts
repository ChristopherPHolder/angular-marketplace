import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design a quote template” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Design a quote template',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          options: toOptions(['English', 'German', 'French']),
        },
        { name: 'openingText', label: 'Opening text', type: 'long-text' },
        { name: 'showUnitPrices', label: 'Show unit prices', type: 'yes-no' },
      ],
    },
  },
];
