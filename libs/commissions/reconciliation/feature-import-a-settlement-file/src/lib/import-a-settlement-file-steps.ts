import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Import a settlement file” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Import a settlement file',
    schema: {
      fields: [
        {
          name: 'provider',
          label: 'Provider',
          type: 'choice',
          required: true,
          options: toOptions([
            'Card acquirer',
            'Bank',
            'Wallet service',
            'Installment partner',
          ]),
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'settlementDate',
          label: 'Settlement date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
