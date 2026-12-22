import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Price, readPrice, readPriceOptions } from '../price';
import { PricePipe } from '../price-pipe';

/** Price on a card, where there is room for a few letters. */
@Component({
  selector: 'field-price-card-label',
  imports: [PricePipe],
  template: `
    <strong [class.sale]="value()?.was">{{
      value() | price: options().isRange : 'lowest'
    }}</strong>
  `,
  styles: `
    .sale {
      color: var(--color-danger);
    }
  `,
})
export class PriceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });

  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );
}
