import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AbuseReportDraft } from '@marketplace/entities/abuse-report/model';

/** What the page knows without asking. */
export interface AbuseReportStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function abuseReportDraftFrom(
  values: FormValues,
  from: AbuseReportStart,
): AbuseReportDraft {
  const answers = new Answers(values);
  return {
    subjectText: answers.text('subjectText'),
    subject: answers.choice('subject', 'listing'),
    reason: answers.choice('reason', 'fraud'),
    description: answers.text('description'),
    reportedById: from.personId,
    priority: 'low',
  };
}
