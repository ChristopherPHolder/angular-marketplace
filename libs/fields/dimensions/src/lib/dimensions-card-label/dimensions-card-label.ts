import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Dimensions, readDimensions } from '../dimensions';
import { DimensionsPipe } from '../dimensions-pipe';

/** Dimensions on a card, where there is room for a few letters. */
@Component({
  selector: 'field-dimensions-card-label',
  imports: [DimensionsPipe],
  template: ` {{ value() | dimensions }} `,
})
export class DimensionsCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Dimensions | undefined, unknown>(undefined, {
    transform: readDimensions,
  });
}
