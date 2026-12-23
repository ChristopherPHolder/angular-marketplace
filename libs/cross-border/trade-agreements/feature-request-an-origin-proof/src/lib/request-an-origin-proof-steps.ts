import { FormStep } from '@marketplace/core/forms/util';

/** What “Request an origin proof” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'supplierName',
          label: 'Supplier name',
          type: 'text',
          required: true,
        },
        {
          name: 'goodsCovered',
          label: 'Goods covered',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Agreement',
    schema: {
      fields: [
        { name: 'agreement', label: 'Agreement', type: 'text', required: true },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
      ],
    },
  },
];
