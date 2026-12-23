import { FormStep } from '@marketplace/core/forms/util';

/** What “Set an away message” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set an away message',
    schema: {
      fields: [
        {
          name: 'awayMessage',
          label: 'Away message',
          type: 'long-text',
          required: true,
        },
        {
          name: 'replyAutomatically',
          label: 'Reply automatically',
          type: 'yes-no',
        },
        { name: 'showReturnDate', label: 'Show return date', type: 'yes-no' },
      ],
    },
  },
];
