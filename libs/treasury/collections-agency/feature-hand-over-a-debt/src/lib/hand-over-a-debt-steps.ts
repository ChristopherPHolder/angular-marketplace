import { FormStep } from '@marketplace/core/forms/util';

/** What “Hand over a debt” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Hand over a debt',
    schema: {
      fields: [
        {
          name: 'invoiceNumber',
          label: 'Invoice number',
          type: 'text',
          required: true,
        },
        { name: 'agency', label: 'Agency', type: 'text', required: true },
        { name: 'lastReminderSent', label: 'Last reminder sent', type: 'date' },
        {
          name: 'noteCollector',
          label: 'Note for the collector',
          type: 'long-text',
        },
      ],
    },
  },
];
