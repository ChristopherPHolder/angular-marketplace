import { FormStep } from '@marketplace/core/forms/util';

/** What “Model a configurable offer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Model a configurable offer',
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
          name: 'basePrice',
          label: 'Base price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'optionGroupsOne',
          label: 'Option groups, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
