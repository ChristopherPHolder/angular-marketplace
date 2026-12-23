import { Answers, FormValues } from '@marketplace/core/forms/util';
import { IncidentDraft } from '@marketplace/entities/incident/model';

/** What the page knows without asking. */
export interface IncidentStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function incidentDraftFrom(
  values: FormValues,
  from: IncidentStart,
): IncidentDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    severity: answers.choice('severity', 'minor'),
    area: answers.choice('area', 'system'),
    startedAt: answers.day('startedAt'),
    resolvedAt: answers.has('resolvedAt')
      ? answers.text('resolvedAt')
      : undefined,
    summary: answers.has('summary') ? answers.text('summary') : undefined,
    reporterId: from.personId,
  };
}
