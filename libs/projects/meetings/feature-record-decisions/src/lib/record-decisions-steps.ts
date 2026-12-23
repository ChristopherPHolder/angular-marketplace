import { FormStep } from '@marketplace/core/forms/util';

/** What “Record decisions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record decisions',
    schema: {
      fields: [
        {
          name: 'meetingWas',
          label: 'Meeting it was',
          type: 'text',
          required: true,
        },
        {
          name: 'wasDecided',
          label: 'What was decided',
          type: 'long-text',
          required: true,
        },
        { name: 'whoFollowsUp', label: 'Who follows up', type: 'text' },
      ],
    },
  },
];
