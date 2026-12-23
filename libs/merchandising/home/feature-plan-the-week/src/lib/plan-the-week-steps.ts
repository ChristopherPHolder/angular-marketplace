import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan the week” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Week',
    schema: {
      fields: [
        {
          name: 'weekStarting',
          label: 'Week starting',
          type: 'date',
          required: true,
        },
        {
          name: 'themeWeek',
          label: 'Theme of the week',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Front',
    schema: {
      fields: [
        {
          name: 'leadCategory',
          label: 'Lead category',
          type: 'text',
          required: true,
        },
        { name: 'secondCategory', label: 'Second category', type: 'text' },
        {
          name: 'keepLastWeeks',
          label: 'Keep last week’s hero',
          type: 'yes-no',
        },
      ],
    },
  },
  {
    name: 'Notes',
    schema: {
      fields: [
        {
          name: 'teamShouldKnow',
          label: 'What the team should know',
          type: 'long-text',
        },
      ],
    },
  },
];
