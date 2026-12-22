import { Component, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { NumberInput } from '@marketplace/design-system/number-input';
import { readQuantity } from '../quantity';

/** Quantity in the sell form. */
@Component({
  selector: 'field-quantity-form-input',
  imports: [NumberInput, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'One less' | text"
      [increaseLabel]="'One more' | text"
      [min]="0"
      [required]="attribute().required ?? false"
      [value]="value() ?? null"
      (valueChange)="count($event)"
    >
      <span slot="end">{{ attribute().unit | text }}</span>
    </ds-number-input>
  `,
})
export class QuantityFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readQuantity,
  });
  readonly valueChange = output<number | undefined>();

  /** Half a piece is a typing mistake that isn't finished yet. */
  protected count(quantity: number | null): void {
    this.valueChange.emit(readQuantity(quantity));
  }
}
