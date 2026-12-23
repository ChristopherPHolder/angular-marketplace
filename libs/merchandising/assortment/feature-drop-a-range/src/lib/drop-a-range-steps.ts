import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Drop a range” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Range',
    schema: {
      fields: [
        {
          name: 'rangeDrop',
          label: 'Range to drop',
          type: 'text',
          required: true,
        },
        { name: 'lastOrderDay', label: 'Last order day', type: 'date' },
      ],
    },
  },
  {
    name: 'Leftovers',
    schema: {
      fields: [
        {
          name: 'happensStock',
          label: 'What happens to the stock',
          type: 'choice',
          required: true,
          options: toOptions([
            'Sell through',
            'Mark down',
            'Return to supplier',
          ]),
        },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
