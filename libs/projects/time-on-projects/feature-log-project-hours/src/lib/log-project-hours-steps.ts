import { FormStep } from '@marketplace/core/forms/util';
import { TIME_ENTRY_SOURCE_OPTIONS } from '@marketplace/entities/time-entry/model';

/** What “Log project hours” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'work', label: 'Worked on', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'breakMinutes',
          label: 'Break',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'source',
          label: 'Recorded by',
          type: 'choice',
          required: true,
          options: [...TIME_ENTRY_SOURCE_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'startedAt',
          label: 'Clocked in',
          type: 'date',
          required: true,
        },
        { name: 'endedAt', label: 'Clocked out', type: 'date' },
      ],
    },
  },
];
