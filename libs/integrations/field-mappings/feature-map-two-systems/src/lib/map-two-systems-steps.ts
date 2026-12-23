import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Map two systems” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Systems',
    schema: {
      fields: [
        {
          name: 'connectionName',
          label: 'Connection name',
          type: 'text',
          required: true,
        },
        {
          name: 'kindRecord',
          label: 'Kind of record',
          type: 'choice',
          required: true,
          options: toOptions(['Product', 'Order', 'Customer', 'Invoice']),
        },
      ],
    },
  },
  {
    name: 'Fields',
    schema: {
      fields: [
        {
          name: 'onePairEach',
          label: 'One pair on each line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
