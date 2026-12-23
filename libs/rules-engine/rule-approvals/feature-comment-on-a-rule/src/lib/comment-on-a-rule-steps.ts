import { FormStep } from '@marketplace/core/forms/util';

/** What “Comment on a rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Comment on a rule',
    schema: {
      fields: [
        { name: 'rule', label: 'Rule', type: 'text', required: true },
        {
          name: 'comment',
          label: 'Your comment',
          type: 'long-text',
          required: true,
        },
        { name: 'blocksRelease', label: 'Blocks the release', type: 'yes-no' },
      ],
    },
  },
];
