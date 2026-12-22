import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { readCoordinates } from '../coordinates';
import { CoordinatesPipe } from '../coordinates-pipe';

/** Coordinates in a table, one line high. */
@Component({
  selector: 'field-coordinates-table-cell',
  imports: [CoordinatesPipe],
  template: ` {{ value() | coordinates }} `,
  styles: `
    :host {
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class CoordinatesTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates | undefined, unknown>(undefined, {
    transform: readCoordinates,
  });
}
