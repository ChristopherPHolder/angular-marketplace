import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Conversation,
  CONVERSATION_KIND,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ConversationRecord, makeConversations } from './make-conversations';

/** Conversations that live in memory. What people change stays until the server stops. */
export function createDemoConversationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Conversation, ConversationDraft> {
  const demo = connection.market(market);

  const settle = (item: ConversationRecord, now: string): Conversation => ({
    ...item,
    startedByName: item.guest?.name ?? demo.nameOf('user', item.startedById),
    withName: demo.nameOf('user', item.withId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
    messages: item.messages.map((one) => ({
      ...one,
      authorName:
        item.guest && !one.authorId
          ? item.guest.name
          : demo.nameOf('user', one.authorId),
    })),
    lastMessageAt: item.messages.at(-1)?.sentAt ?? now,
  });
  const table = demo.tableOf(CONVERSATION_KIND, makeConversations, settle);

  return demoSource<Conversation, ConversationDraft, ConversationRecord>({
    kind: CONVERSATION_KIND,
    table,
    begin: (draft, id) => ({ status: 'open', unread: 0, ...draft, id }),
    settle,
  });
}
