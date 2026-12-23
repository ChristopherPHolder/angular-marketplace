import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “File a marketplace return” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Return',
    schema: {
      fields: [
        {
          name: 'country',
          label: 'Country',
          type: 'choice',
          required: true,
          options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
        },
        {
          name: 'period',
          label: 'Period',
          type: 'choice',
          required: true,
          options: toOptions(['Last month', 'Last quarter', 'Last year']),
        },
      ],
    },
  },
  {
    name: 'Filing',
    schema: {
      fields: [
        {
          name: 'amountDeclaredEuro',
          label: 'Amount declared in euro',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'filingReference',
          label: 'Filing reference',
          type: 'text',
          required: true,
        },
        { name: 'filed', label: 'Filed on', type: 'date', required: true },
      ],
    },
  },
];
