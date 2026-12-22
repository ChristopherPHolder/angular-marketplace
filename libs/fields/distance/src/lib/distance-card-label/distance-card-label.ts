import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Distance, readDistance } from '../distance';
import { DistancePipe } from '../distance-pipe';

/** Distance on a card, where there is room for a few letters. */
@Component({
  selector: 'field-distance-card-label',
  imports: [DistancePipe, TextPipe],
  template: `
    @if (value() | distance: attribute().unit; as distance) {
      {{ '{distance} away' | text: { distance } }}
    }
  `,
})
export class DistanceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Distance | undefined, unknown>(undefined, {
    transform: readDistance,
  });
}
