import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request an export” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Data',
    schema: {
      fields: [
        {
          name: 'answerExport',
          label: 'What to export',
          type: 'choice',
          required: true,
          options: toOptions(['Orders', 'Listings', 'Customers', 'Ledger']),
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'to', label: 'To', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Privacy',
    schema: {
      fields: [
        {
          name: 'leaveOutPersonal',
          label: 'Leave out personal data',
          type: 'yes-no',
        },
        {
          name: 'whyNeed',
          label: 'Why you need it',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
