import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import { MESSAGE_TEMPLATE_VIEWS } from '@marketplace/entities/message-template/ui';

/** Messages sent when something happens. */
export const routes = pagesOf(
  {
    domain: 'personalization/triggered-messages',
    access: 'permission',
    store: TriggeredMessagesStore,
    views: MESSAGE_TEMPLATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'triggered-messages',
      title: 'Triggered messages',
      intro: 'Messages that send themselves.',
    },
    {
      page: 'detail',
      name: 'triggered-message',
      title: 'Triggered message',
    },
    {
      page: 'ask',
      name: 'set-up-a-trigger',
      title: 'Set up a trigger',
      intro: 'When this happens, send that.',
      submit: 'Set it up',
      done: 'The trigger is saved. Activate it after a test.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'event',
                label: 'Event',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Basket left',
                  'Price dropped',
                  'Back in stock',
                  'No visit in a month',
                ]),
              },
              {
                name: 'waitHours',
                label: 'Wait hours',
                type: 'number',
                min: 0,
                max: 720,
              },
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'templateName',
                label: 'Template name',
                type: 'text',
                required: true,
              },
              {
                name: 'channel',
                label: 'Channel',
                type: 'choice',
                required: true,
                options: toOptions(['E-mail', 'Push', 'Text message']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'trigger-performance',
      title: 'Trigger performance',
      intro: 'Sends, opens and sales for each trigger.',
    },
    {
      page: 'settings',
      name: 'set-sending-limits',
      title: 'Set sending limits',
      intro: 'Too many messages make people leave.',
      submit: 'Keep the limits',
      done: 'No visitor gets more than this.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'mostMessagesWeek',
                label: 'Most messages a week',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'mostPushMessages',
                label: 'Most push messages a day',
                type: 'number',
                min: 0,
                max: 5,
              },
            ],
          },
        },
        {
          name: 'Quiet',
          schema: {
            fields: [
              { name: 'quietFrom', label: 'Quiet from', type: 'time' },
              { name: 'quietUntil', label: 'Quiet until', type: 'time' },
            ],
          },
        },
      ],
    },
  ],
);
