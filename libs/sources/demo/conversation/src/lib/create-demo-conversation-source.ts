import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ConversationSource } from '@marketplace/entities/conversation/contract';
import {
  Conversation,
  ConversationDraft,
  canConversationBecome,
  conversationTitle,
  selectConversations,
} from '@marketplace/entities/conversation/model';

import { ConversationRecord, makeConversations } from './make-conversations';

/** Conversations that live in memory. What people change stays until the server stops. */
export function createDemoConversationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ConversationSource {
  const demo = connection.market(market);

  const settle = (item: ConversationRecord): Conversation => ({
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
    lastMessageAt: item.messages.at(-1)?.sentAt ?? demo.at(0),
  });
  const table = demo.table<Conversation>(
    'conversation',
    conversationTitle,
    (start, chance) => makeConversations(start, chance).map(settle),
  );

  return demoSource<Conversation, ConversationDraft, ConversationRecord>({
    label: 'conversation',
    table,
    select: selectConversations,
    begin: (draft, id) => ({ status: 'open', unread: 0, ...draft, id }),
    settle,

    canBecome: canConversationBecome,
  });
}
