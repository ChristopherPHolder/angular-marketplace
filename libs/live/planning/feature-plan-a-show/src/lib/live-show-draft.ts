import { Answers, FormValues } from '@marketplace/core/forms/util';
import { LiveShowDraft } from '@marketplace/entities/live-show/model';

/** What the page knows without asking. */
export interface LiveShowStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function liveShowDraftFrom(
  values: FormValues,
  from: LiveShowStart,
): LiveShowDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    startsAt: answers.day('startsAt'),
    minutes: answers.number('minutes'),
    chat: answers.isYes('chat'),
    userId: from.personId,
    listingIds: [],
  };
}
