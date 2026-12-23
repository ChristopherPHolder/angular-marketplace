import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Respond to an authority” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Order',
    schema: {
      fields: [
        { name: 'authority', label: 'Authority', type: 'text', required: true },
        {
          name: 'theirReference',
          label: 'Their reference',
          type: 'text',
          required: true,
        },
        {
          name: 'kindOrder',
          label: 'Kind of order',
          type: 'choice',
          required: true,
          options: toOptions(['Remove content', 'Give information']),
        },
      ],
    },
  },
  {
    name: 'Response',
    schema: {
      fields: [
        {
          name: 'weDid',
          label: 'What we did',
          type: 'long-text',
          required: true,
        },
        { name: 'sent', label: 'Sent on', type: 'date', required: true },
      ],
    },
  },
];
