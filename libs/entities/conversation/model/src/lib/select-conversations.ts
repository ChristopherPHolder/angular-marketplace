import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Conversation } from './conversation';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_CONVERSATION_SORT = '-lastMessageAt';

/** The words one is found by. */
export function conversationWords(conversation: Conversation): string {
  return [
    conversation.subject,
    conversation.startedByName,
    conversation.withName,
    ...conversation.messages.map((one) => one.authorName),
    ...conversation.messages.map((one) => one.text),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectConversations(
  conversations: readonly Conversation[],
  {
    text = '',
    sort = STANDARD_CONVERSATION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Conversation> {
  const { items, total } = searchWithin(
    conversations,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: conversationWords,
      values: (conversation) => ({ ...conversation }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
