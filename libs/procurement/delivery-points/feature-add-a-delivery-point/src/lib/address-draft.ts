import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AddressDraft } from '@marketplace/entities/address/model';

/** What the page knows without asking. */
export interface AddressStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function addressDraftFrom(
  values: FormValues,
  from: AddressStart,
): AddressDraft {
  const answers = new Answers(values);
  return {
    label: answers.text('label'),
    recipient: answers.text('recipient'),
    street: answers.text('street'),
    extra: answers.has('extra') ? answers.text('extra') : undefined,
    postalCode: answers.text('postalCode'),
    city: answers.text('city'),
    country: answers.text('country'),
    phone: answers.has('phone') ? answers.text('phone') : undefined,
    use: answers.choice('use', 'delivery'),
    preferred: answers.isYes('preferred'),
    instructions: answers.has('instructions')
      ? answers.text('instructions')
      : undefined,
    userId: from.personId,
  };
}
