import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { UnitPrice, readUnitPrice } from '../unit-price';
import { UnitPricePipe } from '../unit-price-pipe';

/** Unit price on a card, where there is room for a few letters. */
@Component({
  selector: 'field-unit-price-card-label',
  imports: [UnitPricePipe],
  template: ` {{ value() | unitPrice }} `,
})
export class UnitPriceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<UnitPrice | undefined, unknown>(undefined, {
    transform: readUnitPrice,
  });
}
