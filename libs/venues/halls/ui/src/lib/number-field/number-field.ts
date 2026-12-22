import { Component, computed, inject, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';

/** A number with its name and its unit, for panels full of them. An empty field changes nothing. */
@Component({
  selector: 'venues-number-field',
  imports: [FormField, NumberInput, TextPipe],
  template: `
    <ds-form-field
      [label]="label() | text"
      [note]="unit() && (unit() | text)"
      [help]="help() && (help() | text)"
    >
      <ds-number-input
        [decreaseLabel]="'Less' | text"
        [increaseLabel]="'More' | text"
        [decimalSeparator]="separator()"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        (valueChange)="change($event)"
      />
    </ds-form-field>
  `,
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
    }
  `,
})
export class NumberField {
  /** In English, like the unit and the help. They go through the market's texts. */
  readonly label = input.required<string>();
  readonly unit = input('');
  readonly help = input('');
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input(1);
  readonly value = model.required<number>();

  private readonly texts = inject(Texts);
  protected readonly separator = computed(() =>
    this.texts.number(1.5).includes(',') ? ',' : '.',
  );

  protected change(value: number | null): void {
    if (value === null || value === this.value()) return;
    // Half a number is on its way to a whole one: 1 is below 10, but 12 isn't.
    if (value < (this.min() ?? -Infinity) || value > (this.max() ?? Infinity)) {
      return;
    }
    this.value.set(value);
  }
}
