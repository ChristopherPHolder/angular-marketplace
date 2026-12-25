import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber, numberIn } from '@marketplace/sources/made-up/stand-in';

/** Something support has to solve. */
export interface Ticket {
  readonly id: string;
  readonly status: string;
  readonly display_id: string;
  readonly subject: string;
  readonly description: string;
  readonly category: string;
  readonly priority: string;
  readonly requester_ref: string;
  readonly requester_name: string;
  readonly agent_ref: string | null;
  readonly agent_name: string | null;
  readonly thread_id: string | null;
  readonly thread_subject: string | null;
  readonly csat: number | null;
  readonly created_at: string;
  readonly updated_at: string;
  readonly due_at: string | null;
}

/** What can be said about one. The rest is up to them. */
export type TicketInput = Omit<
  Ticket,
  | 'id'
  | 'display_id'
  | 'requester_name'
  | 'agent_name'
  | 'thread_subject'
  | 'created_at'
  | 'updated_at'
>;

const ABOUT = [
  ['I can’t sign in', 'I tried it twice and get the same message.', 'account'],
  [
    'Where is my refund?',
    'It was announced last week, but nothing arrived.',
    'payment',
  ],
  [
    'How do I change my address?',
    'I moved, and my order is still on its way.',
    'order',
  ],
  [
    'My listing is gone',
    'It was online yesterday, and today it isn’t.',
    'listing',
  ],
] as const;
/** What is there on the first day. */
export function firstTickets({ world, chance, at }: Book): readonly Ticket[] {
  return Array.from({ length: 80 }, (_, index) => index).map((_, index) => {
    const [subject, text, topic] = chance.pick(ABOUT);
    const openedById = world.somebody(chance).id;
    const assigneeId = chance.happens(0.8) ? 'demo:3' : undefined;
    const conversationId = chance.happens(0.6)
      ? world.conversations[index % world.conversations.length].id
      : undefined;
    return {
      id: `T${index + 1}`,
      status: chance.weighted({
        new: 2,
        open: 4,
        pending: 2,
        resolved: 3,
        closed: 2,
      }),
      display_id: `C-${500 + index}`,
      subject: subject,
      description: text,
      category: topic,
      priority: chance.weighted({ medium: 6, low: 2, high: 1 }),
      requester_ref: openedById,
      requester_name: world.nameOf('user', openedById) ?? '',
      agent_ref: assigneeId ? assigneeId : null,
      agent_name: assigneeId ? (world.nameOf('user', assigneeId) ?? '') : null,
      thread_id: conversationId ? `H${ownNumber(conversationId)}` : null,
      thread_subject: conversationId
        ? (world.nameOf('conversation', conversationId) ?? '')
        : null,
      csat: chance.happens(0.6) ? chance.between(10, 50) / 10 : null,
      created_at: at(-chance.between(20, 90)),
      updated_at: at(-chance.between(0, 19)),
      due_at: chance.happens(0.6) ? at(chance.between(-1, 3)) : null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newTicket(
  input: TicketInput,
  id: string,
  { world, at }: Book,
): Ticket {
  return {
    display_id: `C-${numberIn(id)}`,
    requester_name:
      world.nameOf('user', input.requester_ref) ?? input.requester_ref,
    agent_name: input.agent_ref
      ? (world.nameOf('user', input.agent_ref) ?? input.agent_ref)
      : null,
    thread_subject: input.thread_id
      ? (world.nameOf('conversation', `demo:${numberIn(input.thread_id)}`) ??
        input.thread_id)
      : null,
    created_at: at(0),
    updated_at: at(0),
    ...input,
    id,
  };
}
