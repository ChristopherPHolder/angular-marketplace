import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a catalog to accounts” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a catalog to accounts',
    schema: {
      fields: [
        {
          name: 'catalogName',
          label: 'Catalog name',
          type: 'text',
          required: true,
        },
        {
          name: 'accountNamesOne',
          label: 'Account names, one per line',
          type: 'long-text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
      ],
    },
  },
];
