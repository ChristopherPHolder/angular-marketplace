import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload a utility bill” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload a utility bill',
    schema: {
      fields: [
        {
          name: 'linkBill',
          label: 'Link to the bill',
          type: 'link',
          required: true,
        },
        {
          name: 'supplierUtility',
          label: 'Supplier of the utility',
          type: 'text',
        },
        {
          name: 'periodEnding',
          label: 'Period ending',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
