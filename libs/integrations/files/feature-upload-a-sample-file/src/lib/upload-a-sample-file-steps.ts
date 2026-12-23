import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Upload a sample file” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload a sample file',
    schema: {
      fields: [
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
          required: true,
          options: toOptions(['CSV', 'XML', 'JSON', 'Spreadsheet']),
        },
        {
          name: 'firstRowHas',
          label: 'First row has column names',
          type: 'yes-no',
        },
      ],
    },
  },
];
