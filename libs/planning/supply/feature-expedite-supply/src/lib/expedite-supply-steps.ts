import { FormStep } from '@marketplace/core/forms/util';

/** What “Expedite supply” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Expedite supply',
    schema: {
      fields: [
        {
          name: 'purchaseOrderNumber',
          label: 'Purchase order number',
          type: 'text',
          required: true,
        },
        {
          name: 'neededLatest',
          label: 'Needed at the latest',
          type: 'date',
          required: true,
        },
        { name: 'payExtraSpeed', label: 'Pay extra for speed', type: 'yes-no' },
      ],
    },
  },
];
