import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Block stock for a channel” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Block',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'pieces',
          label: 'Pieces',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Channel',
    schema: {
      fields: [
        {
          name: 'channel',
          label: 'Channel',
          type: 'choice',
          required: true,
          options: toOptions(['Web shop', 'Marketplace', 'Stores', 'Partners']),
        },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
];
