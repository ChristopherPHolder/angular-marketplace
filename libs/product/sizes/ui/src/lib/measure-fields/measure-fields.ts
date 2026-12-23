import { Component, computed, input, output } from '@angular/core';
import { RowColumn } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { roughly, toNumber } from '@marketplace/product/basics/util';
import {
  Measures,
  convert,
  howToMeasure,
} from '@marketplace/product/sizes/util';

/** One measure somebody wrote down. Without a value they took it back. */
export interface Measured {
  readonly name: string;
  /** In centimeters. */
  readonly value?: number;
}

/** Asks for what a tape says, and how to hold it. */
@Component({
  selector: 'product-measure-fields',
  imports: [FormField, Input, TextPipe],
  template: `
    @for (field of fields(); track field.name) {
      <ds-form-field
        [label]="field.label | text"
        [note]="unit()"
        [help]="field.how ? (field.how | text) : ''"
      >
        <input
          dsInput
          inputmode="decimal"
          autocomplete="off"
          [value]="field.value"
          (change)="read(field.name, $any($event.target).value)"
        />
      </ds-form-field>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
      gap: calc(var(--space) * 4);
    }
  `,
})
export class MeasureFields {
  readonly of = input.required<readonly RowColumn[]>();
  /** What is known already, in centimeters. */
  readonly mine = input<Measures>({});
  readonly unit = input<'cm' | 'in'>('cm');
  readonly measured = output<Measured>();

  protected readonly fields = computed(() =>
    this.of().map(({ name, label }) => {
      const known = this.mine()[name];
      return {
        name,
        label,
        how: howToMeasure(name),
        value: known ? String(roughly(convert(known, 'cm', this.unit()))) : '',
      };
    }),
  );

  protected read(name: string, written: string): void {
    const value = toNumber(written.replace(',', '.'));
    this.measured.emit(
      value && value > 0
        ? { name, value: convert(value, this.unit(), 'cm') }
        : { name },
    );
  }
}
