import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Search alert” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Search alert',
    schema: {
      fields: [
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          options: toOptions(['Right away', 'Once a day', 'Once a week']),
        },
        { name: 'quietNight', label: 'Quiet at night', type: 'yes-no' },
        { name: 'byEMail', label: 'By e-mail', type: 'yes-no' },
        { name: 'thisDevice', label: 'On this device', type: 'yes-no' },
        {
          name: 'onlyBelowThis',
          label: 'Only below this price',
          type: 'number',
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
