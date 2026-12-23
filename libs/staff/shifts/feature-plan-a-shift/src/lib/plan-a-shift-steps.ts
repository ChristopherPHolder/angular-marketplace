import { FormStep } from '@marketplace/core/forms/util';
import { SHIFT_TEAM_OPTIONS } from '@marketplace/entities/shift/model';

/** What “Plan a shift” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'work', label: 'What for', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'team',
          label: 'Team',
          type: 'choice',
          required: true,
          options: [...SHIFT_TEAM_OPTIONS],
        },
        {
          name: 'breakMinutes',
          label: 'Break',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
