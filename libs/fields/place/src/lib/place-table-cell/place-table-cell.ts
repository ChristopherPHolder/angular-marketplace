import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Place, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** Place in a table, one line high. */
@Component({
  selector: 'field-place-table-cell',
  imports: [PlacePipe],
  template: ` {{ value() | place: 'short' }} `,
})
export class PlaceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
}
