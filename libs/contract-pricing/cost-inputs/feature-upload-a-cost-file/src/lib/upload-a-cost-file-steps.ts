import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload a cost file” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload a cost file',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
