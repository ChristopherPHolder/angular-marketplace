import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Grade an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Look',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'grade',
          label: 'Grade',
          type: 'choice',
          required: true,
          options: toOptions(['Like new', 'Very good', 'Good', 'Fair']),
        },
        {
          name: 'scratchesMarks',
          label: 'Scratches and marks',
          type: 'long-text',
        },
      ],
    },
  },
  {
    name: 'Test',
    schema: {
      fields: [
        { name: 'works', label: 'It works', type: 'yes-no' },
        { name: 'allPartsAre', label: 'All parts are there', type: 'yes-no' },
      ],
    },
  },
];
