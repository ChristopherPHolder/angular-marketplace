import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ShiftDraft } from '@marketplace/entities/shift/model';

/** What the page knows without asking. */
export interface ShiftStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function shiftDraftFrom(
  values: FormValues,
  from: ShiftStart,
): ShiftDraft {
  const answers = new Answers(values);
  return {
    work: answers.text('work'),
    team: answers.choice('team', 'counter'),
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    breakMinutes: answers.number('breakMinutes'),
    note: answers.has('note') ? answers.text('note') : undefined,
  };
}
