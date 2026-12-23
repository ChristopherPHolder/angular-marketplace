import { Answers, FormValues } from '@marketplace/core/forms/util';
import { SupplierDraft } from '@marketplace/entities/supplier/model';

/** What the page knows without asking. */
export interface SupplierStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function supplierDraftFrom(
  values: FormValues,
  from: SupplierStart,
): SupplierDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    contactName: answers.text('contactName'),
    email: answers.text('email'),
    phone: answers.has('phone') ? answers.text('phone') : undefined,
    street: answers.text('street'),
    city: answers.text('city'),
    country: answers.text('country'),
    goods: answers.list('goods'),
    minimumOrder: answers.money('minimumOrder', from.currency),
    deliveryDays: answers.number('deliveryDays'),
    paymentDays: answers.number('paymentDays'),
    note: answers.has('note') ? answers.text('note') : undefined,
  };
}
