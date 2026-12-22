import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import {
  findCountry,
  readInternational,
  toInternational,
  toNational,
  type PhoneCountry,
} from '../phone-number';

/** A phone number, typed the way people know it and kept as `+43664123456`. */
@Component({
  selector: 'ds-phone-input',
  templateUrl: './phone-input.html',
  styleUrl: './phone-input.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '(focusout)': 'leave($event)',
  },
})
export class PhoneInput implements FormValueControl<string> {
  /** The international number, or an empty text. */
  readonly value = model('');
  /** The code of the country to start with. The first one unless told otherwise. */
  readonly country = model<string>();
  readonly countries = input.required<readonly PhoneCountry[]>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** Names both parts together, unless something else does. */
  readonly label = input<string>();
  readonly countryLabel = input.required<string>();
  readonly numberLabel = input.required<string>();
  readonly placeholder = input('');
  readonly touch = output<void>();

  protected readonly selected = computed(
    () =>
      findCountry(this.value(), this.countries(), this.country()) ??
      this.countries().find(({ code }) => code === this.country()) ??
      this.countries()[0],
  );
  /** Stays as typed. Only a number from outside replaces it. */
  protected readonly text = linkedSignal<string, string>({
    source: this.value,
    computation: (value, previous) => {
      const country = this.selected();
      if (!country) return value;
      if (previous && toInternational(previous.value, country) === value) {
        return previous.value;
      }
      return toNational(value, country);
    },
  });

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected type(text: string): void {
    const international = readInternational(text);
    if (international) {
      this.takeInternational(international, text);
      return;
    }
    const country = this.selected();
    if (country) this.value.set(toInternational(text, country));
    this.text.set(text);
  }

  protected pickCountry(code: string): void {
    const text = this.text();
    const country = this.countries().find((country) => country.code === code);
    if (!country) return;
    this.country.set(code);
    this.value.set(toInternational(text, country));
    this.text.set(text);
  }

  protected leave(event: FocusEvent): void {
    if (!this.element.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }

  /** Somebody pasted or typed a number with its country. */
  private takeInternational(number: string, text: string): void {
    const country = findCountry(number, this.countries(), this.country());
    if (!country) {
      this.value.set('');
      this.text.set(text);
      return;
    }
    const national = toNational(number, country);
    this.country.set(country.code);
    this.value.set(national && number);
    this.text.set(national);
  }
}
