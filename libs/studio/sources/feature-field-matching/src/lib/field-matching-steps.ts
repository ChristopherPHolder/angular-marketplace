import { FormStep } from '@marketplace/core/forms/util';

/** What “Field matching” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Field matching',
    schema: {
      fields: [
        {
          name: 'titleComesFrom',
          label: 'Title comes from',
          type: 'text',
          required: true,
        },
        {
          name: 'priceComesFrom',
          label: 'Price comes from',
          type: 'text',
          required: true,
        },
        { name: 'picturesComeFrom', label: 'Pictures come from', type: 'text' },
        {
          name: 'categoryComesFrom',
          label: 'Category comes from',
          type: 'text',
        },
        {
          name: 'leaveOutWithout',
          label: 'Leave out without a price',
          type: 'yes-no',
        },
        {
          name: 'turnCapitalsInto',
          label: 'Turn capitals into normal words',
          type: 'yes-no',
        },
      ],
    },
  },
];
