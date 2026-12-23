import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Claim marketing funds” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Activity',
    schema: {
      fields: [
        {
          name: 'did',
          label: 'What you did',
          type: 'choice',
          required: true,
          options: toOptions([
            'Print advert',
            'Online campaign',
            'Shop window',
            'Fair stand',
          ]),
        },
        { name: 'dateRan', label: 'Date it ran', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Proof',
    schema: {
      fields: [
        {
          name: 'amountSpentEuro',
          label: 'Amount spent in euro',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'linkReceiptsPictures',
          label: 'Link to receipts and pictures',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
