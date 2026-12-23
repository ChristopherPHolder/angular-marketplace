import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Skip a service” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Skip a service',
    schema: {
      fields: [
        {
          name: 'scheduleName',
          label: 'Schedule name',
          type: 'text',
          required: true,
        },
        {
          name: 'plannedDay',
          label: 'Planned day',
          type: 'date',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Not in use',
            'Replaced soon',
            'Contractor unavailable',
          ]),
        },
      ],
    },
  },
];
