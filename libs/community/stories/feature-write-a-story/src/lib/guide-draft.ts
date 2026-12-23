import { Answers, FormValues } from '@marketplace/core/forms/util';
import { GuideDraft } from '@marketplace/entities/guide/model';

/** What the page knows without asking. */
export interface GuideStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function guideDraftFrom(
  values: FormValues,
  from: GuideStart,
): GuideDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    summary: answers.text('summary'),
    kind: answers.choice('kind', 'article'),
    authorName: answers.text('authorName'),
    minutes: answers.number('minutes'),
    startsAt: answers.has('startsAt') ? answers.text('startsAt') : undefined,
    place: answers.has('place') ? answers.text('place') : undefined,
    sections: [],
    topic: 'other',
  };
}
