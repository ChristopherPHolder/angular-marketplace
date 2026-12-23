import { FormStep } from '@marketplace/core/forms/util';
import { ABSENCE_KIND_OPTIONS } from '@marketplace/entities/absence/model';

/** What “Ask for time off” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'summary', label: 'In short', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...ABSENCE_KIND_OPTIONS],
        },
        { name: 'halfDay', label: 'Half a day', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'from', label: 'First day', type: 'date', required: true },
        { name: 'until', label: 'Last day', type: 'date', required: true },
      ],
    },
  },
];
