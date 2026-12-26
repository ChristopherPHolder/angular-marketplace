import type { Book } from '@marketplace/sources/made-up/stand-in';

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
> &
  Partial<Pick<ProductQuestion, 'helpful_votes' | 'answered_at'>>;

/** What they call the status of ours. */
export const QUESTION_STATUS_WORDS = {
  open: 'unanswered',
  answered: 'answered',
  hidden: 'unlisted',
} as const;

/** What is there on the first day. */
export const firstQuestions = ({ world }: Book): readonly ProductQuestion[] =>
  world.questions.map(({ listing, ...question }, index) => {
    const { askedById, answeredById } = question;
    return {
      id: `que${index + 1}`,
      status: QUESTION_STATUS_WORDS[question.status],
      body: question.text,
      asker_ref: askedById,
      asker_name: world.nameOf('user', askedById) ?? '',
      product_ref: listing.id,
      product_name: listing.title,
      answer: question.answer ?? null,
      answerer_ref: answeredById ?? null,
      answerer_name: answeredById
        ? (world.nameOf('user', answeredById) ?? '')
        : null,
      helpful_votes: question.helpful,
      asked_at: question.askedAt,
      answered_at: question.answeredAt ?? null,
    };
  });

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
    // Somebody answered it just now.
    answered_at: input.answer ? at(0) : null,
    ...input,
    id,
  };
}

/** Nobody had answered when it was asked. */
export const answererNamed = (
  question: ProductQuestion,
  { world }: Book,
): ProductQuestion => ({
  ...question,
  answerer_name: question.answerer_ref
    ? (world.nameOf('user', question.answerer_ref) ?? question.answerer_ref)
    : null,
});
