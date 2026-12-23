import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan a business review” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Meeting',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'time', label: 'Time', type: 'time' },
      ],
    },
  },
  {
    name: 'Agenda',
    schema: {
      fields: [
        {
          name: 'topics',
          label: 'Topics',
          type: 'choices',
          required: true,
          options: toOptions([
            'Sales',
            'Delivery times',
            'Returns',
            'Assortment',
            'Advertising',
          ]),
        },
        {
          name: 'anythingPrepare',
          label: 'Anything to prepare',
          type: 'long-text',
        },
      ],
    },
  },
];
