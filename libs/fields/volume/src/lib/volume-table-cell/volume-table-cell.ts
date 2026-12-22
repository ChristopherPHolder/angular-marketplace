import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Volume, readVolume } from '../volume';
import { VolumePipe } from '../volume-pipe';

/** Volume in a table, one line high. */
@Component({
  selector: 'field-volume-table-cell',
  imports: [VolumePipe],
  template: ` {{ value() | volume: attribute().unit }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class VolumeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Volume | undefined, unknown>(undefined, {
    transform: readVolume,
  });
}
