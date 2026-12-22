import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Distance, readDistance } from '../distance';
import { DistancePipe } from '../distance-pipe';

/** Distance in a table, one line high. */
@Component({
  selector: 'field-distance-table-cell',
  imports: [DistancePipe],
  template: ` {{ value() | distance: attribute().unit }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DistanceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Distance | undefined, unknown>(undefined, {
    transform: readDistance,
  });
}
