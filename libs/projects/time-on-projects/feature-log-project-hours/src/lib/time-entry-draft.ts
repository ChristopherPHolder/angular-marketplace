import { Answers, FormValues } from '@marketplace/core/forms/util';
import { TimeEntryDraft } from '@marketplace/entities/time-entry/model';

/** What the page knows without asking. */
export interface TimeEntryStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function timeEntryDraftFrom(
  values: FormValues,
  from: TimeEntryStart,
): TimeEntryDraft {
  const answers = new Answers(values);
  return {
    work: answers.text('work'),
    startedAt: answers.day('startedAt'),
    endedAt: answers.has('endedAt') ? answers.text('endedAt') : undefined,
    breakMinutes: answers.number('breakMinutes'),
    source: answers.choice('source', 'clock'),
    note: answers.has('note') ? answers.text('note') : undefined,
    userId: from.personId,
  };
}
