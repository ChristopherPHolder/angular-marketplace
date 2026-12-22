import { FormValues } from '@marketplace/core/forms/util';
import { ReviewDraft } from '@marketplace/entities/review/model';

/** What the page knows without asking. */
export interface ReviewStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function reviewDraftFrom(
  answers: FormValues,
  from: ReviewStart,
): ReviewDraft {
  return {
    rating: numberIn(answers['rating']),
    title: textIn(answers['title']),
    text: textIn(answers['text']),
    authorId: from.personId,
    listingId: from.listingId,
    sellerId: from.personId,
    pictures: [],
  };
}

const textIn = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';
const numberIn = (value: unknown) => Number(value) || 0;
