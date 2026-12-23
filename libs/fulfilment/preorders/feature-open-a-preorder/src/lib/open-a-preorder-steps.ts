import { FormStep } from '@marketplace/core/forms/util';

/** What “Open a preorder” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'piecesExpected',
          label: 'Pieces expected',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Dates',
    schema: {
      fields: [
        {
          name: 'ordersOpen',
          label: 'Orders open',
          type: 'date',
          required: true,
        },
        {
          name: 'goodsArrive',
          label: 'Goods arrive',
          type: 'date',
          required: true,
        },
        { name: 'takeDeposit', label: 'Take a deposit', type: 'yes-no' },
      ],
    },
  },
];
