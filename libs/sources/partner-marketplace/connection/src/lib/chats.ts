import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber, numberIn } from '@marketplace/sources/made-up/stand-in';
import { toMillis } from './formats';
export interface PartnerChatMessage {
  readonly id: string;
  readonly fromRef: string;
  readonly fromName: string;
  readonly body: string;
  readonly at: number;
}

/** What a buyer and a shop wrote. */
export interface PartnerChat {
  readonly id: string;
  readonly status: string;
  readonly subject: string;
  readonly buyerRef: string;
  readonly buyerName: string;
  readonly ownerRef: string;
  readonly ownerName: string;
  readonly adId: string | null;
  readonly adHeadline: string | null;
  readonly chatType: string;
  readonly lines: readonly PartnerChatMessage[];
  readonly unreadCount: number;
  readonly lastLineAt: number;
}

/** What can be said about one. The rest is up to them. */
export type PartnerChatInput = Omit<
  PartnerChat,
  'id' | 'buyerName' | 'ownerName' | 'adHeadline' | 'unreadCount' | 'lastLineAt'
>;

/** What is there on the first day. */
export function firstChats({
  world,
  chance,
  at,
}: Book): readonly PartnerChat[] {
  return world.conversations.map((conversation, index) => {
    const listing = chance.pick(world.listings);
    const owner =
      world.sellers.find(({ id }) => id === listing.sellerId)?.userId ??
      'demo:2';
    const asking = world.somebody(chance).id;
    const days = chance.between(1, 20);
    const startedById = asking;
    const withId = owner;
    const listingId = listing.id;
    return {
      id: `c${index + 1}`,
      status: chance.weighted({ open: 6, closed: 1 }),
      subject: conversation.name,
      buyerRef: startedById,
      buyerName: world.nameOf('user', startedById) ?? '',
      ownerRef: withId,
      ownerName: world.nameOf('user', withId) ?? '',
      adId: listingId ? `a${ownNumber(listingId)}` : null,
      adHeadline: listingId ? (world.nameOf('listing', listingId) ?? '') : null,
      chatType: chance.weighted({ private: 1 }),
      lines: [
        'Hello! Is it still available?',
        'Yes, it is. Would you like to see it?',
      ]
        .map((text, step) => ({
          id: String(step + 1),
          authorId: step ? owner : asking,
          authorName: world.nameOf('user', step ? owner : asking) ?? '',
          text,
          sentAt: at(step - days),
        }))
        .map((one) => ({
          id: one.id,
          fromRef: one.authorId,
          fromName: one.authorName,
          body: one.text,
          at: toMillis(one.sentAt),
        })),
      unreadCount: chance.between(0, 5),
      lastLineAt: toMillis(at(1 - days)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newPartnerChat(
  input: PartnerChatInput,
  id: string,
  { world, at }: Book,
): PartnerChat {
  return {
    buyerName: world.nameOf('user', input.buyerRef) ?? input.buyerRef,
    ownerName: world.nameOf('user', input.ownerRef) ?? input.ownerRef,
    adHeadline: input.adId
      ? (world.nameOf('listing', `demo:${numberIn(input.adId)}`) ?? input.adId)
      : null,
    unreadCount: 0,
    lastLineAt: toMillis(at(0)),
    ...input,
    id,
  };
}
