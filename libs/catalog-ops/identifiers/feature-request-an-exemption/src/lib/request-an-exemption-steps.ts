import { FormStep } from '@marketplace/core/forms/util';

/** What “Request an exemption” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request an exemption',
    schema: {
      fields: [
        { name: 'brand', label: 'Brand', type: 'text', required: true },
        {
          name: 'productType',
          label: 'Product type',
          type: 'text',
          required: true,
        },
        {
          name: 'whyThereNo',
          label: 'Why is there no barcode?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
