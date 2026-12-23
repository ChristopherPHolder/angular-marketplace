import { FormStep } from '@marketplace/core/forms/util';

/** What “Move sellers to a plan” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sellers',
    schema: {
      fields: [
        {
          name: 'sellerNumbers',
          label: 'Seller numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'newPlan', label: 'New plan', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Timing',
    schema: {
      fields: [
        {
          name: 'answerSwitch',
          label: 'Switch on',
          type: 'date',
          required: true,
        },
        {
          name: 'noticeSellers',
          label: 'Notice to sellers',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
