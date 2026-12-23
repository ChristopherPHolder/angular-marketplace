import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a course” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'groupPerson',
          label: 'Group or person',
          type: 'text',
          required: true,
        },
        { name: 'course', label: 'Course', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Until',
    schema: {
      fields: [
        { name: 'lastDay', label: 'Last day', type: 'date', required: true },
        {
          name: 'remindThemWeek',
          label: 'Remind them a week before',
          type: 'yes-no',
        },
      ],
    },
  },
];
