import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pause a destination” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pause a destination',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'from', label: 'From', type: 'date', required: true },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'New rules',
            'Carrier stopped',
            'Payment trouble',
            'High returns',
          ]),
        },
      ],
    },
  },
];
