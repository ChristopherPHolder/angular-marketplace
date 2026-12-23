import { FormStep } from '@marketplace/core/forms/util';

/** What “Configure a strategy” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Configure a strategy',
    schema: {
      fields: [
        {
          name: 'shareSimilarItems',
          label: 'Share of similar items',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'sharePopularItems',
          label: 'Share of popular items',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'shareNewItems',
          label: 'Share of new items',
          type: 'number',
          min: 0,
          max: 100,
        },
        { name: 'onlyStock', label: 'Only what is in stock', type: 'yes-no' },
        {
          name: 'mostFromOne',
          label: 'Most from one seller',
          type: 'number',
          min: 1,
          max: 20,
        },
      ],
    },
  },
];
