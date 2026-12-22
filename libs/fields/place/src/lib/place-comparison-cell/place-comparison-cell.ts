import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Place, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** Place next to other listings. */
@Component({
  selector: 'field-place-comparison-cell',
  imports: [PlacePipe],
  template: ` {{ value() | place }} `,
})
export class PlaceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
}
