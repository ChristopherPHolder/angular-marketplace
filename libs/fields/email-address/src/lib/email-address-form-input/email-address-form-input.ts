import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Input } from '@marketplace/design-system/input';
import { likelyAddress, readEmailAddress } from '../email-address';

/** Email address in the sell form. */
@Component({
  selector: 'field-email-address-form-input',
  imports: [Button, Input, TextPipe],
  template: `
    <input
      dsInput
      type="email"
      inputmode="email"
      autocomplete="email"
      autocapitalize="none"
      spellcheck="false"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (blur)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">{{ 'An address looks like name@example.com' | text }}</p>
    }

    @if (likely(); as likely) {
      <button dsButton type="button" variant="ghost" (click)="type(likely)">
        {{ 'Did you mean {address}?' | text: { address: likely } }}
      </button>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-danger);
    }
  `,
})
export class EmailAddressFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
  readonly valueChange = output<string | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readEmailAddress(previous.value) === value
        ? previous.value
        : value === undefined
          ? ''
          : value,
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      readEmailAddress(this.typed()) === undefined,
  );

  protected readonly likely = computed(() => {
    const address = this.value();
    return this.left() && address ? likelyAddress(address) : undefined;
  });

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readEmailAddress(text));
  }
}
