import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Grade a returned item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Item',
    schema: {
      fields: [
        {
          name: 'returnNumber',
          label: 'Return number',
          type: 'text',
          required: true,
        },
        {
          name: 'grade',
          label: 'Grade',
          type: 'choice',
          required: true,
          options: toOptions(['Like new', 'Good', 'Used', 'Defective']),
        },
      ],
    },
  },
  {
    name: 'Findings',
    schema: {
      fields: [
        {
          name: 'packagingComplete',
          label: 'Packaging complete',
          type: 'yes-no',
        },
        { name: 'allPartsPresent', label: 'All parts present', type: 'yes-no' },
        { name: 'noticed', label: 'What you noticed', type: 'long-text' },
      ],
    },
  },
];
