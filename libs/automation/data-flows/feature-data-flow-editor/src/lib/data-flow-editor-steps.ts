import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Data flow editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'From',
    schema: {
      fields: [
        { name: 'source', label: 'Source', type: 'text', required: true },
        {
          name: 'take',
          label: 'What to take',
          type: 'choice',
          required: true,
          options: toOptions(['Listings', 'Orders', 'People', 'Invoices']),
        },
      ],
    },
  },
  {
    name: 'On the way',
    schema: {
      fields: [
        {
          name: 'leaveOutRows',
          label: 'Leave out rows without a price',
          type: 'yes-no',
        },
        {
          name: 'turnPricesInto',
          label: 'Turn prices into our currency',
          type: 'yes-no',
        },
      ],
    },
  },
  {
    name: 'To',
    schema: {
      fields: [
        { name: 'target', label: 'Target', type: 'text', required: true },
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          required: true,
          options: toOptions(['Every hour', 'Every night', 'Every week']),
        },
      ],
    },
  },
];
