import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPercentage } from '../percentage';
import { PercentagePipe } from '../percentage-pipe';

/** Percentage on a card, where there is room for a few letters. */
@Component({
  selector: 'field-percentage-card-label',
  imports: [PercentagePipe],
  template: ` {{ value() | percentage }} `,
})
export class PercentageCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readPercentage,
  });
}
