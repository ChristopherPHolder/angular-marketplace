import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load conversations, and what is worth knowing about each. */
export const conversationData = recordData<Conversation>({
  loader: ConversationLoader,
  repository: ConversationRepository,
  label: 'Conversation',
  failed: 'We couldn’t load the conversations',
  titleOf: conversationTitle,
  sort: '-lastMessageAt',
  statuses: CONVERSATION_STATUSES,
  choices: { status: CONVERSATION_STATUSES, kind: CONVERSATION_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'lastMessageAt', label: 'Last message', kind: 'date' },
  ],
});
