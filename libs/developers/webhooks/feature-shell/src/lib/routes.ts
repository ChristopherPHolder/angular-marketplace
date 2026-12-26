import { pagesOf } from '@marketplace/core/kinds/feature';
import { WebhooksStore } from '@marketplace/developers/webhooks/data-access';
import { WEBHOOK_VIEWS } from '@marketplace/entities/webhook/ui';

/** Telling other programs what happened. */
export const routes = pagesOf(
  {
    domain: 'developers/webhooks',
    access: 'signed-in',
    store: WebhooksStore,
    views: WEBHOOK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'webhooks',
      title: 'Webhooks',
      intro: 'Where we send news, and which addresses stopped answering.',
    },
    {
      page: 'detail',
      name: 'webhook',
      title: 'Webhook',
    },
    {
      page: 'create',
      name: 'add-a-webhook',
      title: 'Add a webhook',
      intro: 'An address of yours, and what should be sent there.',
      submit: 'Add it',
      done: 'It is added. Send a test to see that it arrives.',
    },
  ],
);
