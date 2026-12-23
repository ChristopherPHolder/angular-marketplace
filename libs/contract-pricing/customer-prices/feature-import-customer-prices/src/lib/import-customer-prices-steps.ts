import { FormStep } from '@marketplace/core/forms/util';

/** What “Import customer prices” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Import customer prices',
    schema: {
      fields: [
        {
          name: 'linkSpreadsheet',
          label: 'Link to the spreadsheet',
          type: 'link',
          required: true,
        },
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'replaceExistingPrices',
          label: 'Replace existing prices',
          type: 'yes-no',
        },
      ],
    },
  },
];
