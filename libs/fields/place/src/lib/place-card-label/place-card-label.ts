import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Place, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** Place on a card, where there is room for a few letters. */
@Component({
  selector: 'field-place-card-label',
  imports: [PlacePipe],
  template: ` {{ value() | place: 'short' }} `,
})
export class PlaceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
}
