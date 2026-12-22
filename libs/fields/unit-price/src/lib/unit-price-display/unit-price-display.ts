import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ByTheUnitPipe } from '../by-the-unit-pipe';
import { UnitPrice, readUnitPrice } from '../unit-price';
import { UnitPricePipe } from '../unit-price-pipe';

/** Unit price on the page of a listing. */
@Component({
  selector: 'field-unit-price-display',
  imports: [ByTheUnitPipe, UnitPricePipe],
  template: `
    {{ value() | unitPrice }}
    @if (value() | byTheUnit: 'only-if-different'; as other) {
      <span class="other">({{ other }})</span>
    }
  `,
  styles: `
    .other {
      color: var(--color-text-muted);
    }
  `,
})
export class UnitPriceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<UnitPrice | undefined, unknown>(undefined, {
    transform: readUnitPrice,
  });
}
