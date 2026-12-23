import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a meeting” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a meeting',
    schema: {
      fields: [
        {
          name: 'meetingTitle',
          label: 'Meeting title',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'starts', label: 'Starts at', type: 'time' },
        { name: 'agenda', label: 'Agenda', type: 'long-text', required: true },
      ],
    },
  },
];
