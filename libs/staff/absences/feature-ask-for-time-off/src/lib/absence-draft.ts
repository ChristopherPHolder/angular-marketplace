import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AbsenceDraft } from '@marketplace/entities/absence/model';

/** What the page knows without asking. */
export interface AbsenceStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function absenceDraftFrom(
  values: FormValues,
  from: AbsenceStart,
): AbsenceDraft {
  const answers = new Answers(values);
  return {
    summary: answers.text('summary'),
    kind: answers.choice('kind', 'holiday'),
    from: answers.day('from'),
    until: answers.day('until'),
    halfDay: answers.isYes('halfDay'),
    note: answers.has('note') ? answers.text('note') : undefined,
    userId: from.personId,
  };
}
