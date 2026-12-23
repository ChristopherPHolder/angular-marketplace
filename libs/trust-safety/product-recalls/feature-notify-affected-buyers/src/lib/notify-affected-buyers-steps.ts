import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Notify affected buyers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Recall',
    schema: {
      fields: [
        {
          name: 'recallNumber',
          label: 'Recall number',
          type: 'text',
          required: true,
        },
        {
          name: 'channels',
          label: 'Channels',
          type: 'choices',
          required: true,
          options: toOptions(['E-mail', 'Text message', 'In the inbox']),
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'theyMust',
          label: 'What they must do',
          type: 'long-text',
          required: true,
        },
        {
          name: 'remindThoseWho',
          label: 'Remind those who don’t open it',
          type: 'yes-no',
        },
      ],
    },
  },
];
