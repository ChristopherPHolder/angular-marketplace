import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Chase a shipment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Chase a shipment',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'urgent',
          label: 'How urgent',
          type: 'choice',
          required: true,
          options: toOptions([
            'Polite reminder',
            'Urgent',
            'Cancel if no answer',
          ]),
        },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
