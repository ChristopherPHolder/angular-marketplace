import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ReviewDraft } from '@marketplace/entities/review/model';

/** What the page knows without asking. */
export interface ReviewStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function reviewDraftFrom(
  values: FormValues,
  from: ReviewStart,
): ReviewDraft {
  const answers = new Answers(values);
  return {
    rating: answers.number('rating'),
    title: answers.text('title'),
    text: answers.text('text'),
    authorId: from.personId,
    listingId: from.listingId,
    sellerId: from.personId,
    pictures: [],
  };
}
