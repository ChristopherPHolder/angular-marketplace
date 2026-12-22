import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { Place, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** Place on the page of a listing. */
@Component({
  selector: 'field-place-display',
  imports: [Icon, PlacePipe],
  template: `
    @if (value(); as place) {
      <ds-icon name="map-pin" /> {{ place | place }}
    }
  `,
})
export class PlaceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
}
