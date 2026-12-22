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
import { Input } from '@marketplace/design-system/input';
import { readSerialNumber } from '../serial-number';

/** Serial number in the sell form. */
@Component({
  selector: 'field-serial-number-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      autocomplete="off"
      autocapitalize="characters"
      spellcheck="false"
      enterkeyhint="done"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (blur)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">
        {{ 'Only letters, numbers, dots, slashes and dashes' | text }}
      </p>
    }

    <p class="help">
      {{ 'Buyers only see the last characters until they ask' | text }}
    </p>
  `,
  styles: `
    :host {
      display: block;
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-danger);
    }

    input {
      font-family: monospace;
    }
    .help {
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class SerialNumberFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSerialNumber,
  });
  readonly valueChange = output<string | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readSerialNumber(previous.value) === value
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
      readSerialNumber(this.typed()) === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readSerialNumber(text));
  }
}
