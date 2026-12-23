import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a return reason” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'wordingShownBuyers',
          label: 'Wording shown to buyers',
          type: 'text',
          required: true,
        },
        {
          name: 'group',
          label: 'Group',
          type: 'choice',
          required: true,
          options: toOptions([
            'Product',
            'Delivery',
            'Buyer’s choice',
            'Seller’s mistake',
          ]),
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        { name: 'photoNeeded', label: 'Photo needed', type: 'yes-no' },
        {
          name: 'buyerPaysPostage',
          label: 'Buyer pays postage',
          type: 'yes-no',
        },
      ],
    },
  },
];
