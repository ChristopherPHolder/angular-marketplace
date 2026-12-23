import { FormStep } from '@marketplace/core/forms/util';

/** What “Unblock a shopper” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Shopper',
    schema: {
      fields: [
        {
          name: 'eMailShopper',
          label: 'E-mail of the shopper',
          type: 'text',
          required: true,
        },
        { name: 'orderNumber', label: 'Order number', type: 'text' },
      ],
    },
  },
  {
    name: 'Decision',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
        { name: 'onlyThisOnce', label: 'Only this once', type: 'yes-no' },
      ],
    },
  },
];
