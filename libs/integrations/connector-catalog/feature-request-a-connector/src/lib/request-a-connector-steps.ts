import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request a connector” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'System',
    schema: {
      fields: [
        {
          name: 'nameSystem',
          label: 'Name of the system',
          type: 'text',
          required: true,
        },
        {
          name: 'shouldFlow',
          label: 'What should flow',
          type: 'choices',
          required: true,
          options: toOptions([
            'Orders',
            'Stock',
            'Prices',
            'Invoices',
            'Customers',
          ]),
        },
      ],
    },
  },
  {
    name: 'Need',
    schema: {
      fields: [
        {
          name: 'workToday',
          label: 'How you work today',
          type: 'long-text',
          required: true,
        },
        { name: 'websiteSystem', label: 'Website of the system', type: 'link' },
      ],
    },
  },
];
