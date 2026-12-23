import { Answers, FormValues } from '@marketplace/core/forms/util';
import { DeliveryAreaDraft } from '@marketplace/entities/delivery-area/model';

/** What the page knows without asking. */
export interface DeliveryAreaStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function deliveryAreaDraftFrom(
  values: FormValues,
  from: DeliveryAreaStart,
): DeliveryAreaDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    postalCodes: answers.list('postalCodes'),
    fee: answers.money('fee', from.currency),
    freeFrom: answers.has('freeFrom')
      ? answers.money('freeFrom', from.currency)
      : undefined,
    leadDays: answers.number('leadDays'),
    weekdays: answers.list('weekdays'),
    sameDay: answers.isYes('sameDay'),
  };
}
