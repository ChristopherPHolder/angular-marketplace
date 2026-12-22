import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { PhoneInput } from '@marketplace/design-system/phone-input';
import { phoneCountries, readPhoneNumber } from '../phone-number';

/** Phone number in the sell form. */
@Component({
  selector: 'field-phone-number-form-input',
  imports: [PhoneInput, TextPipe],
  template: `
    <ds-phone-input
      [label]="attribute().label | text"
      [countryLabel]="'Country' | text"
      [numberLabel]="attribute().label | text"
      [countries]="countries()"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (touch)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">{{ 'This number is too short or too long' | text }}</p>
    }
  `,
  styles: `
    p {
      margin: var(--space) 0 0;
      color: var(--color-danger);
    }
  `,
})
export class PhoneNumberFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readPhoneNumber,
  });
  readonly valueChange = output<string | undefined>();

  private readonly texts = inject(Texts);

  protected readonly countries = computed(() =>
    phoneCountries(this.texts.language(), this.attribute().options),
  );
  /** Also what isn't a whole number yet. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readPhoneNumber(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () => this.left() && this.typed() !== '' && !readPhoneNumber(this.typed()),
  );

  protected type(number: string): void {
    this.left.set(false);
    this.typed.set(number);
    this.valueChange.emit(readPhoneNumber(number));
  }
}
