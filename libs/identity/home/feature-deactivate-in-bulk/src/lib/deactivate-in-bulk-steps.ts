import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Deactivate in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Accounts',
    schema: {
      fields: [
        {
          name: 'eMailAddresses',
          label: 'E-mail addresses',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Left the company',
            'Contract ended',
            'Never used',
            'Security',
          ]),
        },
        {
          name: 'keepTheirData',
          label: 'Keep their data for how many days',
          type: 'number',
          min: 0,
          max: 365,
        },
      ],
    },
  },
];
