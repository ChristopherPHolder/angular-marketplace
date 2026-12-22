import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { FileValue, readFile } from '../file';
import { FileFormatPipe } from '../file-format-pipe';

/** File on a card, where there is room for a few letters. */
@Component({
  selector: 'field-file-card-label',
  imports: [FileFormatPipe, Icon],
  template: `
    @if (value(); as file) {
      <ds-icon name="file" /> {{ file | fileFormat }}
    }
  `,
})
export class FileCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
}
