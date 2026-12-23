import { FormStep } from '@marketplace/core/forms/util';

/** What “Send gifts in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Recipients',
    schema: {
      fields: [
        {
          name: 'linkList',
          label: 'Link to the list',
          type: 'link',
          required: true,
        },
        {
          name: 'valuePerGift',
          label: 'Value per gift',
          type: 'number',
          required: true,
          min: 5,
          max: 5000,
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        { name: 'greeting', label: 'Greeting', type: 'long-text' },
        { name: 'send', label: 'Send on', type: 'date' },
      ],
    },
  },
];
