import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Volume, readVolume } from '../volume';
import { VolumePipe } from '../volume-pipe';

/** Everything in liters, so the numbers can be compared. */
@Component({
  selector: 'field-volume-comparison-cell',
  imports: [VolumePipe],
  template: ` {{ value() | volume: attribute().unit : 'compared' }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class VolumeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Volume | undefined, unknown>(undefined, {
    transform: readVolume,
  });
}
