import { FormStep } from '@marketplace/core/forms/util';

/** What “Import fact samples” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Import fact samples',
    schema: {
      fields: [
        { name: 'factType', label: 'Fact type', type: 'text', required: true },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'removeNamesAddresses',
          label: 'Remove names and addresses',
          type: 'yes-no',
        },
      ],
    },
  },
];
