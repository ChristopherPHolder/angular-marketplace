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
import { readYear } from '../year';

/** Year in the sell form. */
@Component({
  selector: 'field-year-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      inputmode="numeric"
      maxlength="4"
      autocomplete="off"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (blur)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">{{ 'Write a year with four digits' | text }}</p>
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
    input {
      max-inline-size: 8em;
    }
  `,
})
export class YearFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readYear,
  });
  readonly valueChange = output<number | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<number | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readYear(previous.value) === value
        ? previous.value
        : value === undefined
          ? ''
          : String(value),
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      readYear(this.typed()) === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readYear(text));
  }
}
