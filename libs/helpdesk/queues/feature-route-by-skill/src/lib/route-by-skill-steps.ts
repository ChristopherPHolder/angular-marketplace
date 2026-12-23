import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Route by skill” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Route by skill',
    schema: {
      fields: [
        {
          name: 'matchLanguageCustomer',
          label: 'Match the language of the customer',
          type: 'yes-no',
        },
        {
          name: 'ticketsPerAgent',
          label: 'Tickets per agent at once',
          type: 'number',
          min: 1,
          max: 50,
        },
        {
          name: 'ifNobodyFits',
          label: 'If nobody fits',
          type: 'choice',
          options: toOptions(['Wait', 'Give to anyone', 'Tell the lead']),
        },
      ],
    },
  },
];
