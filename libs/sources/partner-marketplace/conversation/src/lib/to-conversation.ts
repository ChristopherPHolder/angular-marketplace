import { ourWord } from '@marketplace/core/sources/util';
import {
  PartnerChat,
  PartnerChatInput,
  fromOwnId,
  toOwnId,
  fromMillis,
  toMillis,
} from '@marketplace/sources/partner-marketplace/connection';
import type {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Conversation['status'], string>> = {
  open: 'open',
  archived: 'closed',
  blocked: 'blocked',
};
const KIND_WORDS: Readonly<Record<Conversation['kind'], string>> = {
  private: 'private',
  support: 'support',
  forum: 'forum',
  assistant: 'assistant',
};

/** What a buyer and a shop wrote. As a conversation of ours. */
export function toConversation(partnerChat: PartnerChat): Conversation {
  return {
    id: fromOwnId(partnerChat.id),
    status: ourWord(STATUS_WORDS, partnerChat.status, 'open'),
    subject: partnerChat.subject,
    startedById: partnerChat.buyerRef,
    startedByName: partnerChat.buyerName,
    withId: partnerChat.ownerRef,
    withName: partnerChat.ownerName,
    listingId:
      partnerChat.adId === null ? undefined : fromOwnId(partnerChat.adId),
    listingName: partnerChat.adHeadline ?? undefined,
    kind: ourWord(KIND_WORDS, partnerChat.chatType, 'private'),
    messages: partnerChat.lines.map((one) => ({
      id: one.id,
      authorId: one.fromRef,
      authorName: one.fromName,
      text: one.body,
      sentAt: fromMillis(one.at),
    })),
    unread: partnerChat.unreadCount,
    lastMessageAt: fromMillis(partnerChat.lastLineAt),
  };
}

export function fromConversation(
  conversation: ConversationDraft,
): PartnerChatInput {
  return {
    status: STATUS_WORDS[conversation.status ?? 'open'],
    subject: conversation.subject,
    buyerRef: conversation.startedById,
    ownerRef: conversation.withId,
    adId:
      conversation.listingId === undefined
        ? null
        : toOwnId(conversation.listingId),
    chatType: KIND_WORDS[conversation.kind],
    lines: conversation.messages.map((one) => ({
      id: one.id,
      fromRef: one.authorId,
      fromName: one.authorName,
      body: one.text,
      at: toMillis(one.sentAt),
    })),
  };
}
