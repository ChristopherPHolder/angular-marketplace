import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ConsignmentDraft } from '@marketplace/entities/consignment/model';

/** What the page knows without asking. */
export interface ConsignmentStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function consignmentDraftFrom(
  values: FormValues,
  from: ConsignmentStart,
): ConsignmentDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    description: answers.text('description'),
    estimate: answers.money('estimate', from.currency),
    reserve: answers.has('reserve')
      ? answers.money('reserve', from.currency)
      : undefined,
    commission: answers.number('commission'),
    pieces: answers.number('pieces'),
    consignorId: from.personId,
  };
}
