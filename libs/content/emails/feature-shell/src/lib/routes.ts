import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EmailsStore } from '@marketplace/content/emails/data-access';
import { MESSAGE_TEMPLATE_VIEWS } from '@marketplace/entities/message-template/ui';

/** The messages the market sends by email. */
export const routes = pagesOf(
  {
    domain: 'content/emails',
    access: 'permission',
    store: EmailsStore,
    views: MESSAGE_TEMPLATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'email-templates',
      title: 'Email templates',
      intro: 'Every email the market sends, and whether it is in use.',
    },
    {
      page: 'change',
      name: 'email-editor',
      title: 'Email editor',
      intro: 'Change the words, and see the subject as readers will.',
      submit: 'Save the email',
      done: 'Saved.',
    },
    {
      page: 'ask',
      name: 'test-an-email',
      title: 'Test an email',
      intro: 'Send it to yourself first. Mistakes are cheaper there.',
      submit: 'Send the test',
      done: 'Sent. Look into your inbox in a minute.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'send',
                label: 'Send it to',
                type: 'email',
                required: true,
              },
              {
                name: 'whichEmail',
                label: 'Which email',
                type: 'text',
                required: true,
              },
              {
                name: 'pretendReader',
                label: 'Pretend the reader is',
                type: 'choice',
                options: toOptions(['A new buyer', 'A regular', 'A seller']),
              },
            ],
          },
        },
      ],
    },
  ],
);
