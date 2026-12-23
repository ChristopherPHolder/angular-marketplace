import { FormStep } from '@marketplace/core/forms/util';

/** What “Set automatic refunds” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set automatic refunds',
    schema: {
      fields: [
        {
          name: 'refundOnceUp',
          label: 'Refund at once up to',
          type: 'number',
          required: true,
          min: 0,
          max: 500,
        },
        {
          name: 'onlyBuyersOrders',
          label: 'Only for buyers with orders at least',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'stopFlaggedReturners',
          label: 'Stop for flagged returners',
          type: 'yes-no',
        },
      ],
    },
  },
];
