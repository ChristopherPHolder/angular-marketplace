import { ourWord } from '@marketplace/core/sources/util';
import {
  Ticket,
  TicketInput,
  fromOwnId,
  toOwnId,
} from '@marketplace/sources/support-tool/connection';
import type { Case, CaseDraft } from '@marketplace/entities/case/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Case['status'], string>> = {
  new: 'new',
  open: 'open',
  waiting: 'pending',
  solved: 'resolved',
  closed: 'closed',
};
const TOPIC_WORDS: Readonly<Record<Case['topic'], string>> = {
  account: 'account',
  order: 'order',
  payment: 'payment',
  listing: 'listing',
  other: 'other',
};
const PRIORITY_WORDS: Readonly<Record<Case['priority'], string>> = {
  low: 'low',
  normal: 'medium',
  urgent: 'high',
};

/** Something support has to solve. As a case of ours. */
export function toCase(ticket: Ticket): Case {
  return {
    id: fromOwnId(ticket.id),
    status: ourWord(STATUS_WORDS, ticket.status, 'new'),
    number: ticket.display_id,
    subject: ticket.subject,
    text: ticket.description,
    topic: ourWord(TOPIC_WORDS, ticket.category, 'account'),
    priority: ourWord(PRIORITY_WORDS, ticket.priority, 'low'),
    openedById: ticket.requester_ref,
    openedByName: ticket.requester_name,
    assigneeId: ticket.agent_ref ?? undefined,
    assigneeName: ticket.agent_name ?? undefined,
    conversationId:
      ticket.thread_id === null ? undefined : fromOwnId(ticket.thread_id),
    conversationName: ticket.thread_subject ?? undefined,
    satisfaction: ticket.csat ?? undefined,
    openedAt: ticket.created_at,
    updatedAt: ticket.updated_at,
    answerBy: ticket.due_at ?? undefined,
  };
}

export function fromCase(supportCase: CaseDraft): TicketInput {
  return {
    status: STATUS_WORDS[supportCase.status ?? 'new'],
    subject: supportCase.subject,
    description: supportCase.text,
    category: TOPIC_WORDS[supportCase.topic],
    priority: PRIORITY_WORDS[supportCase.priority],
    requester_ref: supportCase.openedById,
    agent_ref: supportCase.assigneeId ?? null,
    thread_id:
      supportCase.conversationId === undefined
        ? null
        : toOwnId(supportCase.conversationId),
    csat: supportCase.satisfaction ?? null,
    due_at: supportCase.answerBy ?? null,
  };
}
