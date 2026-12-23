import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RepairDraft } from '@marketplace/entities/repair/model';

/** What the page knows without asking. */
export interface RepairStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function repairDraftFrom(
  values: FormValues,
  from: RepairStart,
): RepairDraft {
  const answers = new Answers(values);
  return {
    fault: answers.text('fault'),
    diagnosis: answers.has('diagnosis') ? answers.text('diagnosis') : undefined,
    estimate: answers.has('estimate')
      ? answers.money('estimate', from.currency)
      : undefined,
    cost: answers.has('cost')
      ? answers.money('cost', from.currency)
      : undefined,
    warranty: answers.isYes('warranty'),
    promisedAt: answers.day('promisedAt'),
    userId: from.personId,
  };
}
