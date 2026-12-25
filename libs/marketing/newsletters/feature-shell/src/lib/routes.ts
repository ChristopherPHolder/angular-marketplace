import { pagesOf } from '@marketplace/core/kinds/feature';
import { NewslettersStore } from '@marketplace/marketing/newsletters/data-access';
import { MESSAGE_TEMPLATE_VIEWS } from '@marketplace/entities/message-template/ui';

/** Letters to the people who asked for them. */
export const routes = pagesOf(
  {
    domain: 'marketing/newsletters',
    access: 'permission',
    store: NewslettersStore,
    views: MESSAGE_TEMPLATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'newsletters',
      title: 'Newsletters',
      intro: 'Written, waiting and sent letters.',
    },
    {
      page: 'detail',
      name: 'newsletter',
      title: 'Newsletter',
    },
    {
      page: 'create',
      name: 'write-a-newsletter',
      title: 'Write a newsletter',
      intro: 'Write to one person, even if thousands read it.',
      submit: 'Save the newsletter',
      done: 'Saved. It is not sent before you say so.',
    },
  ],
);
