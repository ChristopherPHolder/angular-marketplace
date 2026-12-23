import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ClientDraft } from '@marketplace/entities/client/model';

/** What the page knows without asking. */
export interface ClientStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function clientDraftFrom(
  values: FormValues,
  from: ClientStart,
): ClientDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    contactName: answers.text('contactName'),
    contactEmail: answers.text('contactEmail'),
    country: answers.text('country'),
    package: answers.choice('package', 'starter'),
    monthlyFee: answers.money('monthlyFee', from.currency),
    renewsAt: answers.day('renewsAt'),
  };
}
