import { DateTime, Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Question } from '@marketplace/entities/question/model';
import { Conflict, Forbidden, Invalid } from '@marketplace/server/http';
import type { AreaMarket, MarketWish } from '@marketplace/server/plugins';

/** Whoever answers does so in their own name, and nobody changes what was answered. */
export const checkQuestion = Effect.fn('checkQuestion')(function* (
  { before, changes, by }: MarketWish,
  { data }: AreaMarket,
) {
  if (!changes) return undefined;
  const was = before as unknown as Question | undefined;
  const { text, answer, listingId } = changes as Partial<Question>;
  if ((text !== undefined || !was) && !text?.trim()) {
    return yield* new Invalid({ message: 'Write down what you want to know' });
  }
  if (was) {
    if (text !== undefined && was.answer) {
      return yield* new Conflict({ message: 'This has an answer already' });
    }
    if (answer === undefined) return undefined;
    if (!answer.trim()) {
      return yield* new Invalid({ message: 'Write an answer first' });
    }
    return {
      ...changes,
      answer: answer.trim(),
      answeredById: by.user?.id,
      answeredAt: DateTime.formatIso(yield* DateTime.now),
      // Staff hid it for a reason.
      ...(was.status === 'open' && { status: 'answered' }),
    };
  }

  const [listing] = listingId ? yield* data.find('listing', [listingId]) : [];
  if (!listing) {
    return yield* new Invalid({ message: 'Say what it is about' });
  }
  if ((listing as unknown as Listing).sellerId === by.sellerId) {
    return yield* new Forbidden({ message: 'You sell this yourself' });
  }
  const { answer: _, answeredById: __, ...asked } = changes;
  return { ...asked, status: 'open' };
});
