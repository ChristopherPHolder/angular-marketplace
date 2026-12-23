import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign pictures” asks, in the order it asks it. */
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
          name: 'fileNames',
          label: 'File names',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Order',
    schema: {
      fields: [
        { name: 'mainPicture', label: 'Main picture', type: 'text' },
        {
          name: 'replaceOldOnes',
          label: 'Replace the old ones',
          type: 'yes-no',
        },
      ],
    },
  },
];
