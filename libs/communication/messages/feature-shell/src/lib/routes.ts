import { pagesOf } from '@marketplace/core/kinds/feature';
import { MessagesStore } from '@marketplace/communication/messages/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Buyers and sellers talking. */
export const routes = pagesOf(
  {
    domain: 'communication/messages',
    access: 'signed-in',
    store: MessagesStore,
    views: CONVERSATION_VIEWS,
  },
  [
    {
      page: 'own',
      name: 'conversations',
      title: 'Conversations',
      load: async () =>
        (
          await import(
            '@marketplace/communication/messages/feature-conversations'
          )
        ).ConversationsPage,
    },
    {
      page: 'own',
      name: 'conversation',
      title: 'Conversation',
      needsId: true,
      load: async () =>
        (
          await import(
            '@marketplace/communication/messages/feature-conversation'
          )
        ).ConversationPage,
    },
    {
      page: 'list',
      name: 'blocked-people',
      title: 'Blocked people',
      intro: 'They can’t write to you, and don’t know it.',
      always: { status: 'blocked' },
    },
  ],
);
