import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Install an app” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Permissions',
    schema: {
      fields: [
        {
          name: 'iHaveRead',
          label: 'I have read what it may see',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'tellMeWhen',
          label: 'Tell me when it asks for more',
          type: 'yes-no',
        },
      ],
    },
  },
  {
    name: 'Setup',
    schema: {
      fields: [
        {
          name: 'whoMayUse',
          label: 'Who may use it?',
          type: 'choice',
          required: true,
          options: toOptions(['Only me', 'My team', 'Everybody']),
        },
        {
          name: 'anythingStart',
          label: 'Anything to start with',
          type: 'long-text',
        },
      ],
    },
  },
];
