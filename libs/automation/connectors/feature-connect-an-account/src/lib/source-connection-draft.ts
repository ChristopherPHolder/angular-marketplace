import { Answers, FormValues } from '@marketplace/core/forms/util';
import { SourceConnectionDraft } from '@marketplace/entities/source-connection/model';

/** What the page knows without asking. */
export interface SourceConnectionStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function sourceConnectionDraftFrom(
  values: FormValues,
  from: SourceConnectionStart,
): SourceConnectionDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    source: answers.text('source'),
    provides: answers.list('provides'),
    address: answers.text('address'),
    schedule: answers.choice('schedule', 'live'),
    marketId: '',
  };
}
