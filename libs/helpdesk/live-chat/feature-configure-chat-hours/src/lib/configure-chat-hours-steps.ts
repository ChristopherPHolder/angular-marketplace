import { FormStep } from '@marketplace/core/forms/util';

/** What “Configure chat hours” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Configure chat hours',
    schema: {
      fields: [
        { name: 'chatOpens', label: 'Chat opens at', type: 'time' },
        { name: 'chatCloses', label: 'Chat closes at', type: 'time' },
        {
          name: 'offerMessageForm',
          label: 'Offer a message form outside',
          type: 'yes-no',
        },
        {
          name: 'chatsPerAgent',
          label: 'Chats per agent',
          type: 'number',
          min: 1,
          max: 10,
        },
      ],
    },
  },
];
