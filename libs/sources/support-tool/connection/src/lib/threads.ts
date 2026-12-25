import type { Book } from '@marketplace/sources/made-up/stand-in';

export interface ThreadMessage {
  readonly id: string;
  readonly author_ref: string;
  readonly author_name: string;
  readonly body: string;
  readonly created_at: string;
}

/** What was written back and forth. */
export interface Thread {
  readonly id: string;
  readonly status: string;
  readonly subject: string;
  readonly requester_ref: string;
  readonly requester_name: string;
  readonly agent_ref: string;
  readonly agent_name: string;
  readonly product_ref: string | null;
  readonly product_name: string | null;
  readonly channel: string;
  readonly entries: readonly ThreadMessage[];
  readonly unread_count: number;
  readonly last_reply_at: string;
}

/** What can be said about one. The rest is up to them. */
export type ThreadInput = Omit<
  Thread,
  | 'id'
  | 'requester_name'
  | 'agent_name'
  | 'product_name'
  | 'unread_count'
  | 'last_reply_at'
>;

/** What is there on the first day. */
export function firstThreads({ world, chance, at }: Book): readonly Thread[] {
  return world.conversations.map((conversation, index) => {
    const asking = world.somebody(chance);
    const days = chance.between(1, 20);
    const startedById = asking.id;
    const withId = 'demo:3';
    const listingId = undefined as string | undefined;
    return {
      id: `H${index + 1}`,
      status: chance.weighted({ open: 5, archived: 2 }),
      subject: conversation.name,
      requester_ref: startedById,
      requester_name: world.nameOf('user', startedById) ?? '',
      agent_ref: withId,
      agent_name: world.nameOf('user', withId) ?? '',
      product_ref: listingId ? listingId : null,
      product_name: listingId
        ? (world.nameOf('listing', listingId) ?? '')
        : null,
      channel: chance.weighted({ help_center: 8, bot: 1 }),
      entries: [
        'Hello! Can you help me with this?',
        'Of course. I am looking into it.',
      ]
        .map((text, step) => ({
          id: String(step + 1),
          authorId: step ? 'demo:3' : asking.id,
          authorName: step ? 'Noor Vale' : asking.name,
          text,
          sentAt: at(step - days),
        }))
        .map((one) => ({
          id: one.id,
          author_ref: one.authorId,
          author_name: one.authorName,
          body: one.text,
          created_at: one.sentAt,
        })),
      unread_count: chance.between(0, 5),
      last_reply_at: at(1 - days),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newThread(
  input: ThreadInput,
  id: string,
  { world, at }: Book,
): Thread {
  return {
    requester_name:
      world.nameOf('user', input.requester_ref) ?? input.requester_ref,
    agent_name: world.nameOf('user', input.agent_ref) ?? input.agent_ref,
    product_name: input.product_ref
      ? (world.nameOf('listing', input.product_ref) ?? input.product_ref)
      : null,
    unread_count: 0,
    last_reply_at: at(0),
    ...input,
    id,
  };
}
