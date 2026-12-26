import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** When the market writes to somebody, and when it holds back. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/notifications-logic',
    access: 'permission',
    store: NotificationsLogicStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sending-conditions',
      title: 'Sending conditions',
      intro: 'What triggers a message, and what stops it.',
      views: NOTIFICATION_VIEWS,
      all: 'notifications',
    },
    {
      page: 'detail',
      name: 'sending-condition',
      title: 'Sending condition',
    },
    {
      page: 'ask',
      name: 'define-when-to-notify',
      title: 'Define when to notify',
      intro: 'Write less, but at the right moment.',
      submit: 'Save the condition',
      done: 'Messages follow this from now on.',
      steps: [
        {
          name: 'Trigger',
          schema: {
            fields: [
              {
                name: 'when',
                label: 'When',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Order shipped',
                  'Price dropped',
                  'Payment failed',
                  'Review asked',
                ]),
              },
            ],
          },
        },
        {
          name: 'Delivery',
          schema: {
            fields: [
              {
                name: 'channel',
                label: 'Channel',
                type: 'choice',
                required: true,
                options: toOptions(['Inbox', 'E-mail', 'Push', 'Text message']),
              },
              {
                name: 'waitMinutesBefore',
                label: 'Wait minutes before sending',
                type: 'number',
                min: 0,
                max: 10080,
              },
              {
                name: 'respectQuietHours',
                label: 'Respect quiet hours',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'suppression-figures',
      title: 'Suppression figures',
      intro: 'Messages held back, and by which rule.',
      views: NOTIFICATION_VIEWS,
      all: 'notifications',
    },
    {
      page: 'ask',
      name: 'test-a-condition',
      title: 'Test a condition',
      intro: 'See who would get a message before anyone does.',
      submit: 'Try it',
      done: 'This is who would have been written to.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'condition',
                label: 'Condition',
                type: 'text',
                required: true,
              },
              {
                name: 'pretendDay',
                label: 'Pretend the day is',
                type: 'date',
                required: true,
              },
              {
                name: 'sendSampleMe',
                label: 'Send a sample to me',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
