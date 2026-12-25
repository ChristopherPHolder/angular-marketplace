import type { Conversation, ConversationMessage } from './conversation';

export function lastMessageOf({
  messages,
}: Pick<Conversation, 'messages'>): ConversationMessage | undefined {
  return messages.at(-1);
}

/** Who somebody is talking to. */
export function otherPersonIn(
  { startedById, startedByName, withId, withName }: Conversation,
  ownId: string | undefined,
): { readonly id: string; readonly name: string } {
  return ownId === withId
    ? { id: startedById, name: startedByName }
    : { id: withId, name: withName };
}

/** How many of them somebody hasn't seen yet. Never their own. */
export function unreadFor(
  personId: string | undefined,
  conversation: Pick<Conversation, 'messages' | 'unread'>,
): number {
  return lastMessageOf(conversation)?.authorId === personId
    ? 0
    : conversation.unread;
}
