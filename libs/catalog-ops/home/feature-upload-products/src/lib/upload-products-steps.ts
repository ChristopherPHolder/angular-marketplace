import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Upload products” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload products',
    schema: {
      fields: [
        {
          name: 'batchName',
          label: 'Batch name',
          type: 'text',
          required: true,
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'format',
          label: 'Format',
          type: 'choice',
          options: toOptions(['Spreadsheet', 'CSV', 'XML']),
        },
        {
          name: 'publishWhenValid',
          label: 'Publish when valid',
          type: 'yes-no',
        },
      ],
    },
  },
];
