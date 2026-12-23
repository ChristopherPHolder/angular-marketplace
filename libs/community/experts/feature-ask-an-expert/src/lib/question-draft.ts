import { Answers, FormValues } from '@marketplace/core/forms/util';
import { QuestionDraft } from '@marketplace/entities/question/model';

/** What the page knows without asking. */
export interface QuestionStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function questionDraftFrom(
  values: FormValues,
  from: QuestionStart,
): QuestionDraft {
  const answers = new Answers(values);
  return {
    text: answers.text('text'),
    askedById: from.personId,
    listingId: from.listingId,
  };
}
