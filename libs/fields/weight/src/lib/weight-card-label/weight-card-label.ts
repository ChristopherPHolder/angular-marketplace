import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Weight, readWeight } from '../weight';
import { WeightPipe } from '../weight-pipe';

/** Weight on a card, where there is room for a few letters. */
@Component({
  selector: 'field-weight-card-label',
  imports: [WeightPipe],
  template: ` {{ value() | weight: attribute().unit }} `,
})
export class WeightCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Weight | undefined, unknown>(undefined, {
    transform: readWeight,
  });
}
