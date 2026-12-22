import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Place, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** On a card. Numbers say nothing there, but that it can be found on a map does. */
@Component({
  selector: 'field-place-card-label',
  imports: [Icon, PlacePipe, TextPipe],
  template: `
    @if (value(); as place) {
      @if (place.name) {
        {{ place | place: 'short' }}
      } @else {
        <span [title]="place | place"
          ><ds-icon name="map-pin" /> {{ 'On the map' | text }}</span
        >
      }
    }
  `,
})
export class PlaceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
}
