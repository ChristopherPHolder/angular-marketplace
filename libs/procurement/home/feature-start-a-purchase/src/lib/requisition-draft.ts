import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RequisitionDraft } from '@marketplace/entities/requisition/model';

/** What the page knows without asking. */
export interface RequisitionStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function requisitionDraftFrom(
  values: FormValues,
  from: RequisitionStart,
): RequisitionDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    quantity: answers.number('quantity'),
    unitPrice: answers.money('unitPrice', from.currency),
    reason: answers.has('reason') ? answers.text('reason') : undefined,
    answer: answers.has('answer') ? answers.text('answer') : undefined,
    neededBy: answers.has('neededBy') ? answers.text('neededBy') : undefined,
    requesterId: from.personId,
    companyId: '',
  };
}
