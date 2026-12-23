import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ExperimentDraft } from '@marketplace/entities/experiment/model';

/** What the page knows without asking. */
export interface ExperimentStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function experimentDraftFrom(
  values: FormValues,
  from: ExperimentStart,
): ExperimentDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    hypothesis: answers.text('hypothesis'),
    measure: answers.text('measure'),
    share: answers.number('share'),
    startedAt: answers.has('startedAt') ? answers.text('startedAt') : undefined,
    ownerId: from.personId,
  };
}
