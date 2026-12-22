import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { InOtherUnitsPipe } from '../in-other-units-pipe';
import { Volume, readVolume } from '../volume';
import { VolumePipe } from '../volume-pipe';

/** Volume on the page of a listing. */
@Component({
  selector: 'field-volume-display',
  imports: [InOtherUnitsPipe, VolumePipe],
  template: `
    {{ value() | volume: attribute().unit }}
    @if (value(); as volume) {
      <span class="other">({{ volume | inOtherUnits: attribute().unit }})</span>
    }
  `,
  styles: `
    .other {
      color: var(--color-text-muted);
    }
  `,
})
export class VolumeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Volume | undefined, unknown>(undefined, {
    transform: readVolume,
  });
}
