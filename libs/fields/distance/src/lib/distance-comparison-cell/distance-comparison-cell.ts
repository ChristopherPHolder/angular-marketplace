import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Distance, readDistance } from '../distance';
import { DistancePipe } from '../distance-pipe';

/** Distance next to other listings. */
@Component({
  selector: 'field-distance-comparison-cell',
  imports: [DistancePipe],
  template: ` {{ value() | distance: attribute().unit : 'compared' }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DistanceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Distance | undefined, unknown>(undefined, {
    transform: readDistance,
  });
}
