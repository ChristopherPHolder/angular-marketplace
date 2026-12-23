import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';

/** A number a market can leave open. It is `undefined` then, never 0. */
@Component({
  selector: 'studio-number-setting',
  imports: [FormField, NumberInput, TextPipe],
  template: `<ds-form-field
    [label]="label()"
    [note]="unit()"
    [help]="help()"
    [error]="error()"
  >
    <ds-number-input
      [value]="value() ?? null"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [disabled]="locked()"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      (valueChange)="take($event)"
    />
  </ds-form-field>`,
})
export class NumberSetting {
  readonly label = input.required<string>();
  readonly value = input<number>();
  /** Such as "days" or "%". */
  readonly unit = input<string>();
  /** Say what it means when it is empty. */
  readonly help = input<string>();
  readonly error = input<string>();
  readonly min = input(0);
  readonly max = input<number>();
  readonly step = input(1);
  readonly locked = input(false);
  readonly changed = output<number | undefined>();

  /** One that is out of reach is left alone until somebody typed all of it. */
  protected take(value: number | null): void {
    const { min, max } = { min: this.min(), max: this.max() ?? Infinity };
    if (value !== null && (value < min || value > max)) return;
    if (value !== (this.value() ?? null)) this.changed.emit(value ?? undefined);
  }
}
