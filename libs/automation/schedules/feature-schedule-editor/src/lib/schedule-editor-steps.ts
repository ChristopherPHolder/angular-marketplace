import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'whichWorkflow',
          label: 'Which workflow?',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          required: true,
          options: toOptions([
            'Every hour',
            'Every day',
            'Every week',
            'Every month',
          ]),
        },
        { name: 'time', label: 'At what time', type: 'time' },
        { name: 'firstDay', label: 'First day', type: 'date' },
        { name: 'skipWeekends', label: 'Skip weekends', type: 'yes-no' },
      ],
    },
  },
];
