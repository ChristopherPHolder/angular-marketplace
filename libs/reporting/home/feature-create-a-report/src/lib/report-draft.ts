import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ReportDraft } from '@marketplace/entities/report/model';

/** What the page knows without asking. */
export interface ReportStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function reportDraftFrom(
  values: FormValues,
  from: ReportStart,
): ReportDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    topic: answers.choice('topic', 'sales'),
    schedule: answers.choice('schedule', 'once'),
    summary: answers.has('summary') ? answers.text('summary') : undefined,
    ownerId: from.personId,
  };
}
