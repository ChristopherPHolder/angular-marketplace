import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Conversation } from '@marketplace/entities/conversation/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type ConversationRecord = Omit<
  Conversation,
  'startedByName' | 'withName' | 'listingName' | 'lastMessageAt'
>;

const SAID = [
  'Hello! Is it still available?',
  'Yes, it is. Would you like to see it?',
  'Friday after five would be perfect.',
  'Great, see you then. It is the green door.',
  'Thank you, I am looking forward to it.',
];

/** Conversations on the first day, the same ones every time the server starts. */
export function makeConversations(
  demo: DemoMarket,
  chance: Chance,
): readonly ConversationRecord[] {
  return demo.world.conversations.map(({ id, name: subject }, index) => {
    // The seller and the buyer people sign in as know each other best.
    const listing =
      index % 4
        ? chance.pick(demo.world.listings)
        : demo.world.listings[index % 180];
    const sellerUser =
      demo.world.sellers.find((seller) => seller.id === listing.sellerId)
        ?.userId ?? 'demo:2';
    const somebody = demo.world.somebody(chance).id;
    const kind = chance.weighted({
      private: 12,
      support: 2,
      assistant: 1,
      forum: 1,
    });
    const withId = kind === 'support' ? 'demo:3' : sellerUser;
    const startedById = somebody === withId ? 'demo:1' : somebody;
    const days = chance.mostlyLow(0.05, 20);
    const length = chance.between(1, SAID.length);
    const messages = SAID.slice(0, length).map((text, step) => ({
      id: String(step + 1),
      authorId: step % 2 ? withId : startedById,
      authorName: demo.nameOf('user', step % 2 ? withId : startedById),
      text,
      sentAt: demo.at(-days - (length - 1 - step) * 0.2),
    }));
    return {
      id,
      subject,
      status: chance.weighted({ open: 10, archived: 2, blocked: 1 }),
      startedById,
      withId,
      listingId: kind === 'private' ? listing.id : undefined,
      kind,
      messages,
      unread: chance.happens(0.4) ? chance.between(1, 3) : 0,
    };
  });
}
