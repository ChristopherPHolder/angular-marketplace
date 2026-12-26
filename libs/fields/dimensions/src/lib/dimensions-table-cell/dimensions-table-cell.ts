import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Dimensions, readDimensions } from '../dimensions';
import { DimensionsPipe } from '../dimensions-pipe';

/** Dimensions in a table, one line high. */
@Component({
  selector: 'field-dimensions-table-cell',
  imports: [DimensionsPipe],
  template: ` {{ value() | dimensions }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DimensionsTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Dimensions | undefined, unknown>(undefined, {
    transform: readDimensions,
  });
}
