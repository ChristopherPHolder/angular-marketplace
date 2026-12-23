import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create an alert” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create an alert',
    schema: {
      fields: [
        {
          name: 'watch',
          label: 'Watch',
          type: 'choice',
          options: toOptions([
            'Failed runs',
            'Delay',
            'Missing files',
            'Error rate',
          ]),
        },
        {
          name: 'alertAbove',
          label: 'Alert above',
          type: 'number',
          min: 1,
          max: 10000,
        },
        { name: 'eMailTeam', label: 'E-mail the team', type: 'yes-no' },
        {
          name: 'phoneUrgentCases',
          label: 'Phone for urgent cases',
          type: 'phone',
        },
      ],
    },
  },
];
