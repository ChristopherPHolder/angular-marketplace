import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import { MESSAGE_TEMPLATE_VIEWS } from '@marketplace/entities/message-template/ui';

/** Answers written once and used often. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/macros',
    access: 'permission',
    store: MacrosStore,
    views: MESSAGE_TEMPLATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'saved-replies',
      title: 'Saved replies',
      intro: 'Ready answers, grouped by subject.',
    },
    {
      page: 'detail',
      name: 'saved-reply',
      title: 'Saved reply',
    },
    {
      page: 'create',
      name: 'write-a-saved-reply',
      title: 'Write a saved reply',
      intro: 'Turn an answer you keep typing into one click.',
      submit: 'Save the reply',
      done: 'The reply is saved.',
    },
    {
      page: 'overview',
      name: 'reply-usage',
      title: 'Reply usage',
      intro: 'Which replies help, and which nobody picks.',
      notes: [
        {
          heading: 'Still true',
          text: 'Read the ten most used once a quarter. Prices and rules change under them.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'organise-reply-folders',
      title: 'Organise reply folders',
      intro: 'Keep replies where agents will look for them.',
      submit: 'Save the folders',
      done: 'The folders are saved.',
      steps: [
        {
          name: 'Folders',
          schema: {
            fields: [
              {
                name: 'folderNewReplies',
                label: 'Folder for new replies',
                type: 'text',
              },
              {
                name: 'showUnusedReplies',
                label: 'Show unused replies last',
                type: 'yes-no',
              },
              {
                name: 'sortBy',
                label: 'Sort by',
                type: 'choice',
                options: toOptions(['Name', 'Use', 'Date changed']),
              },
            ],
          },
        },
      ],
    },
  ],
);
