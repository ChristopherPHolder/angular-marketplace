import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NotificationRulesStore } from '@marketplace/studio/notification-rules/data-access';

/** Which event tells whom. */
export const routes = pagesOf(
  {
    domain: 'studio/notification-rules',
    access: 'permission',
    isAlwaysOn: true,
    store: NotificationRulesStore,
  },
  [
    {
      page: 'own',
      name: 'notification-rules',
      title: 'Notification rules',
      load: async () =>
        (
          await import(
            '@marketplace/studio/notification-rules/feature-notification-rules'
          )
        ).NotificationRulesPage,
    },
    {
      page: 'settings',
      name: 'rule-editor',
      title: 'Rule editor',
      intro: 'When this happens, tell these people.',
      submit: 'Save the rule',
      done: 'Saved as a change.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'thisHappens',
                label: 'This happens',
                type: 'choice',
                required: true,
                options: toOptions([
                  'An order is placed',
                  'A price drops',
                  'A review is written',
                  'A payout is sent',
                ]),
              },
            ],
          },
        },
        {
          name: 'Then',
          schema: {
            fields: [
              {
                name: 'tell',
                label: 'Tell',
                type: 'choice',
                required: true,
                options: toOptions(['The buyer', 'The seller', 'Both']),
              },
              {
                name: 'how',
                label: 'How',
                type: 'choices',
                required: true,
                options: toOptions(['Inbox', 'E-mail', 'Push', 'Text message']),
              },
              {
                name: 'words',
                label: 'Words',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
