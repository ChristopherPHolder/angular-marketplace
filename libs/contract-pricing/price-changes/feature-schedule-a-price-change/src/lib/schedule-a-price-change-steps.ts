import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a price change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Schedule a price change',
    schema: {
      fields: [
        {
          name: 'priceList',
          label: 'Price list',
          type: 'text',
          required: true,
        },
        {
          name: 'changePercent',
          label: 'Change in percent',
          type: 'number',
          required: true,
          min: -50,
          max: 100,
        },
        {
          name: 'effective',
          label: 'Effective on',
          type: 'date',
          required: true,
        },
        { name: 'tellCustomers', label: 'Tell customers', type: 'yes-no' },
      ],
    },
  },
];
