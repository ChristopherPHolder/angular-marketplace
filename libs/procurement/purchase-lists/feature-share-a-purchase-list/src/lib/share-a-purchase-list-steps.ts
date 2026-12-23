import { FormStep } from '@marketplace/core/forms/util';

/** What “Share a purchase list” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Share a purchase list',
    schema: {
      fields: [
        {
          name: 'colleagueTeam',
          label: 'Colleague or team',
          type: 'text',
          required: true,
        },
        { name: 'mayTheyChange', label: 'May they change it?', type: 'yes-no' },
        { name: 'note', label: 'A note', type: 'long-text' },
      ],
    },
  },
];
