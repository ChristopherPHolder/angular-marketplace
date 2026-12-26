import { ourWord } from '@marketplace/core/sources/util';
import {
  Thread,
  ThreadInput,
  fromOwnId,
} from '@marketplace/sources/support-tool/connection';
import type {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Conversation['status'], string>> = {
  open: 'open',
  archived: 'archived',
  blocked: 'spam',
};
const KIND_WORDS: Readonly<Record<Conversation['kind'], string>> = {
  private: 'direct',
  support: 'help_center',
  forum: 'community',
  assistant: 'bot',
};

/** What was written back and forth. As a conversation of ours. */
export function toConversation(thread: Thread): Conversation {
  return {
    id: fromOwnId(thread.id),
    status: ourWord(STATUS_WORDS, thread.status, 'open'),
    subject: thread.subject,
    startedById: thread.requester_ref,
    startedByName: thread.requester_name,
    withId: thread.agent_ref,
    withName: thread.agent_name,
    listingId: thread.product_ref ?? undefined,
    listingName: thread.product_name ?? undefined,
    kind: ourWord(KIND_WORDS, thread.channel, 'private'),
    messages: thread.entries.map((one) => ({
      id: one.id,
      authorId: one.author_ref,
      authorName: one.author_name,
      text: one.body,
      sentAt: one.created_at,
    })),
    unread: thread.unread_count,
    lastMessageAt: thread.last_reply_at,
  };
}

export function fromConversation(conversation: ConversationDraft): ThreadInput {
  return {
    status: STATUS_WORDS[conversation.status ?? 'open'],
    subject: conversation.subject,
    requester_ref: conversation.startedById,
    agent_ref: conversation.withId,
    product_ref: conversation.listingId ?? null,
    channel: KIND_WORDS[conversation.kind],
    entries: conversation.messages.map((one) => ({
      id: one.id,
      author_ref: one.authorId,
      author_name: one.authorName,
      body: one.text,
      created_at: one.sentAt,
    })),
  };
}
