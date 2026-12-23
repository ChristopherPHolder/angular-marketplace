import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Watch a figure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Watch a figure',
    schema: {
      fields: [
        { name: 'figureName', label: 'Figure name', type: 'text' },
        {
          name: 'warnWhen',
          label: 'Warn when it',
          type: 'choice',
          options: toOptions([
            'Rises above',
            'Falls below',
            'Changes by percent',
          ]),
        },
        {
          name: 'limit',
          label: 'Limit',
          type: 'number',
          min: 0,
          max: 1000000000,
        },
        {
          name: 'how',
          label: 'How',
          type: 'choice',
          options: toOptions(['E-mail', 'In the app', 'Both']),
        },
        { name: 'onlyWorkdays', label: 'Only on workdays', type: 'yes-no' },
      ],
    },
  },
];
