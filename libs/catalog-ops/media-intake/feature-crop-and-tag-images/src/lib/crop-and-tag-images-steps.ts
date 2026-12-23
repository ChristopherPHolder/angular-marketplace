import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Crop and tag images” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Crop and tag images',
    schema: {
      fields: [
        {
          name: 'folderBatch',
          label: 'Folder or batch',
          type: 'text',
          required: true,
        },
        {
          name: 'crop',
          label: 'Crop',
          type: 'choice',
          options: toOptions(['Square', 'Portrait', 'Keep']),
        },
        { name: 'tags', label: 'Tags', type: 'text' },
        {
          name: 'removeBackground',
          label: 'Remove background',
          type: 'yes-no',
        },
      ],
    },
  },
];
