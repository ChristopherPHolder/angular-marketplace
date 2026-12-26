import type { Book } from '@marketplace/sources/made-up/stand-in';
import { questionAbout } from '@marketplace/sources/made-up/world';

import { optional } from '@marketplace/sources/made-up/stand-in';

/** What somebody wants to know before they buy. */
export interface ProductQuestion {
  readonly id: string;
  readonly status: string;
  readonly body: string;
  readonly asker_ref: string;
  readonly asker_name: string;
  readonly product_ref: string;
  readonly product_name: string;
  readonly answer: string | null;
  readonly answerer_ref: string | null;
  readonly answerer_name: string | null;
  readonly helpful_votes: number;
  readonly asked_at: string;
  readonly answered_at: string | null;
}

/** What can be said about one. The rest is up to them. */
export type ProductQuestionInput = Omit<
  ProductQuestion,
  | 'id'
  | 'asker_name'
  | 'product_name'
  | 'answerer_name'
  | 'helpful_votes'
  | 'asked_at'
  | 'answered_at'
>;

/** What is there on the first day. */
export function firstQuestions({
  world,
  chance,
  at,
}: Book): readonly ProductQuestion[] {
  return Array.from({ length: 70 }, (_, index) => index).map((_, index) => {
    const isAnswered = chance.happens(0.7);
    const listing = chance.pick(world.listings);
    const { question, answer } = questionAbout(listing, world.language, chance);
    const seller = world.sellers.find(({ id }) => id === listing.sellerId);
    const askedById = world.somebody(chance).id;
    const listingId = listing.id;
    const days = chance.between(6, 120);
    const answeredById = isAnswered ? seller?.userId : undefined;
    return {
      id: `que${index + 1}`,
      status: isAnswered ? 'answered' : 'unanswered',
      body: question,
      asker_ref: askedById,
      asker_name: world.nameOf('user', askedById) ?? '',
      product_ref: listingId,
      product_name: world.nameOf('listing', listingId) ?? '',
      answer: optional(isAnswered ? answer : undefined, (it) => it),
      answerer_ref: answeredById ? answeredById : null,
      answerer_name: answeredById
        ? (world.nameOf('user', answeredById) ?? '')
        : null,
      helpful_votes: chance.between(0, 30),
      asked_at: at(-days),
      answered_at: optional(
        isAnswered ? at(chance.mostlyLow(0.1, 3) - days) : undefined,
        (it) => it,
      ),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newProductQuestion(
  input: ProductQuestionInput,
  id: string,
  { world, at }: Book,
): ProductQuestion {
  return {
    asker_name: world.nameOf('user', input.asker_ref) ?? input.asker_ref,
    product_name:
      world.nameOf('listing', input.product_ref) ?? input.product_ref,
    answerer_name: input.answerer_ref
      ? (world.nameOf('user', input.answerer_ref) ?? input.answerer_ref)
      : null,
    helpful_votes: 0,
    asked_at: at(0),
    answered_at: null,
    ...input,
    id,
  };
}
