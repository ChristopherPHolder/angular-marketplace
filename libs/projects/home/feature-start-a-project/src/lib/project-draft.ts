import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ProjectDraft } from '@marketplace/entities/project/model';

/** What the page knows without asking. */
export interface ProjectStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function projectDraftFrom(
  values: FormValues,
  from: ProjectStart,
): ProjectDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    summary: answers.has('summary') ? answers.text('summary') : undefined,
    budget: answers.money('budget', from.currency),
    spent: answers.money('spent', from.currency),
    progress: answers.number('progress'),
    startsAt: answers.day('startsAt'),
    dueAt: answers.day('dueAt'),
    ownerId: from.personId,
  };
}
