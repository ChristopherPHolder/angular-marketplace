import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { readCoordinates } from '../coordinates';
import { CoordinatesPipe } from '../coordinates-pipe';

/** Coordinates next to other listings. */
@Component({
  selector: 'field-coordinates-comparison-cell',
  imports: [CoordinatesPipe],
  template: ` {{ value() | coordinates }} `,
})
export class CoordinatesComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates | undefined, unknown>(undefined, {
    transform: readCoordinates,
  });
}
