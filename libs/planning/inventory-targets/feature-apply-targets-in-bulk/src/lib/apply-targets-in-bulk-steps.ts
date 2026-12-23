import { FormStep } from '@marketplace/core/forms/util';

/** What “Apply targets in bulk” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Apply targets in bulk',
    schema: {
      fields: [
        {
          name: 'categoryName',
          label: 'Category name',
          type: 'text',
          required: true,
        },
        {
          name: 'daysCover',
          label: 'Days of cover',
          type: 'number',
          required: true,
          min: 1,
          max: 365,
        },
        {
          name: 'overwriteExistingTargets',
          label: 'Overwrite existing targets',
          type: 'yes-no',
        },
      ],
    },
  },
];
