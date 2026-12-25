import { pagesOf } from '@marketplace/core/kinds/feature';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Questions answered while the customer waits. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/live-chat',
    access: 'permission',
    store: LiveChatStore,
    views: CONVERSATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'chat-sessions',
      title: 'Chat sessions',
      intro: 'Chats going on and just finished.',
    },
    {
      page: 'detail',
      name: 'chat-transcript',
      title: 'Chat transcript',
    },
    {
      page: 'settings',
      name: 'configure-chat-hours',
      title: 'Configure chat hours',
      intro: 'Show the chat only when somebody is there to answer.',
      submit: 'Save the hours',
      done: 'The chat hours are saved.',
      steps: [
        {
          name: 'Hours',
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
      ],
    },
    {
      page: 'overview',
      name: 'chat-load',
      title: 'Chat load',
      intro: 'How many chats run at once, hour by hour.',
      notes: [
        {
          heading: 'Waiting feels long',
          text: 'After a minute people leave. Add a helper before the peak starts.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'write-a-greeting',
      title: 'Write a greeting',
      intro: 'The first words a visitor reads in the chat.',
      submit: 'Save the greeting',
      done: 'The greeting is saved.',
      steps: [
        {
          name: 'Greeting',
          schema: {
            fields: [
              { name: 'welcomeText', label: 'Welcome text', type: 'text' },
              {
                name: 'textWhileNobody',
                label: 'Text while nobody is free',
                type: 'text',
              },
              {
                name: 'askOrderNumber',
                label: 'Ask for the order number first',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
