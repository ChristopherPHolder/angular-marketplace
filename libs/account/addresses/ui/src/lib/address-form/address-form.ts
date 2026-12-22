import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { Address, AddressDraft } from '@marketplace/entities/address/model';
import { ADDRESS_QUESTIONS } from '../address-questions';

/** Asks for a new address, or changes the one it is given. */
@Component({
  selector: 'account-address-form',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="questions"
    [value]="start()"
    [submitLabel]="submitLabel()"
    [busy]="busy()"
    (submitted)="saved.emit(toDraft($event))"
  />`,
})
export class AddressForm {
  readonly address = input<Address>();
  /** In English: it goes through the market's texts. */
  readonly submitLabel = input('Save the address');
  readonly busy = input(false, { transform: booleanAttribute });
  readonly saved = output<Omit<AddressDraft, 'userId'>>();

  protected readonly questions = ADDRESS_QUESTIONS;
  protected readonly start = computed(
    (): FormValues => ({ use: 'delivery', ...this.address() }),
  );

  protected toDraft(answers: FormValues): Omit<AddressDraft, 'userId'> {
    const text = (name: string) => String(answers[name] ?? '').trim();
    return {
      label: text('label'),
      recipient: text('recipient'),
      street: text('street'),
      // Sent even when empty, or nobody could take a note back.
      extra: text('extra'),
      postalCode: text('postalCode'),
      city: text('city'),
      country: text('country'),
      phone: text('phone'),
      use: text('use') as AddressDraft['use'],
      instructions: text('instructions'),
      preferred: answers['preferred'] === true,
    };
  }
}
