import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Volume, readVolume } from '../volume';
import { VolumePipe } from '../volume-pipe';

/** Volume on a card, where there is room for a few letters. */
@Component({
  selector: 'field-volume-card-label',
  imports: [VolumePipe],
  template: ` {{ value() | volume: attribute().unit }} `,
})
export class VolumeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Volume | undefined, unknown>(undefined, {
    transform: readVolume,
  });
}
