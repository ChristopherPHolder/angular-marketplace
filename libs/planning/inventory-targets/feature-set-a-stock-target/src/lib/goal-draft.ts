import { Answers, FormValues } from '@marketplace/core/forms/util';
import { GoalDraft } from '@marketplace/entities/goal/model';

/** What the page knows without asking. */
export interface GoalStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function goalDraftFrom(values: FormValues, from: GoalStart): GoalDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    measure: answers.text('measure'),
    target: answers.number('target'),
    current: answers.number('current'),
    dueAt: answers.day('dueAt'),
    ownerId: from.personId,
  };
}
