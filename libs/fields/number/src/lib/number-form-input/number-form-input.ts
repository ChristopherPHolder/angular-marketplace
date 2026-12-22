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
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import { formatOf, readAs, readNumber } from '../number';

/** Number in the sell form. */
@Component({
  selector: 'field-number-form-input',
  imports: [Input, NumberInput, TextPipe],
  templateUrl: './number-form-input.html',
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
export class NumberFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });
  readonly valueChange = output<number | undefined>();

  private readonly texts = inject(Texts);

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<number | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readAs(previous.value, 'year') === value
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
      readAs(this.typed(), 'year') === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readAs(text, 'year'));
  }

  /** Half a piece is a typing mistake that isn't finished yet. */
  protected change(number: number | null): void {
    this.valueChange.emit(readAs(number, this.format()));
  }
}
