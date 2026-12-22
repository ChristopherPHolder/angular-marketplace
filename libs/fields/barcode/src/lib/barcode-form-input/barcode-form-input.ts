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
import { kindOfBarcode, readBarcode, readChecked } from '../barcode';

/** Barcode in the sell form. */
@Component({
  selector: 'field-barcode-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      inputmode="numeric"
      autocomplete="off"
      enterkeyhint="done"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (blur)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">{{ problem() | text }}</p>
    }

    @if (kind(); as kind) {
      <p class="kind">{{ kind }}</p>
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

    .kind {
      color: var(--color-success);
    }
  `,
})
export class BarcodeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readBarcode,
  });
  readonly valueChange = output<string | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readChecked(previous.value) === value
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
      readChecked(this.typed()) === undefined,
  );
  protected readonly problem = computed(() =>
    readBarcode(this.typed())
      ? 'One of the digits is wrong'
      : 'A barcode has 8, 12, 13 or 14 digits',
  );

  protected readonly kind = computed(() => {
    const digits = this.value();
    return digits && kindOfBarcode(digits);
  });

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readChecked(text));
  }
}
