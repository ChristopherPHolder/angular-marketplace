import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Weight, readWeight } from '../weight';
import { WeightPipe } from '../weight-pipe';

/** Everything in the same unit, or 900 g looks heavier than 1.2 kg. */
@Component({
  selector: 'field-weight-comparison-cell',
  imports: [WeightPipe],
  template: ` {{ value() | weight: attribute().unit : 'compared' }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class WeightComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Weight | undefined, unknown>(undefined, {
    transform: readWeight,
  });
}
