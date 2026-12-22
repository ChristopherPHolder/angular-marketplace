import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { readCoordinates } from '../coordinates';
import { CoordinatesPipe } from '../coordinates-pipe';

/** On a card. Numbers say nothing there, but that it can be found on a map does. */
@Component({
  selector: 'field-coordinates-card-label',
  imports: [CoordinatesPipe, Icon, TextPipe],
  template: `
    @if (value(); as place) {
      <span [title]="place | coordinates"
        ><ds-icon name="map-pin" /> {{ 'On the map' | text }}</span
      >
    }
  `,
})
export class CoordinatesCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates | undefined, unknown>(undefined, {
    transform: readCoordinates,
  });
}
