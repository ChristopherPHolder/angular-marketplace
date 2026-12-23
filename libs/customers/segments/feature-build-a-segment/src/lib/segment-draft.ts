import { Answers, FormValues } from '@marketplace/core/forms/util';
import { SegmentDraft } from '@marketplace/entities/segment/model';

/** What the page knows without asking. */
export interface SegmentStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function segmentDraftFrom(
  values: FormValues,
  from: SegmentStart,
): SegmentDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    match: answers.choice('match', 'all'),
    conditions: [],
    ownerId: from.personId,
  };
}
