import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FileSizePipe } from '@marketplace/fields/shared';
import { FileValue, readFile } from '../file';
import { FileFormatPipe } from '../file-format-pipe';

/** File next to other listings. */
@Component({
  selector: 'field-file-comparison-cell',
  imports: [FileFormatPipe, FileSizePipe],
  template: `
    @if (value(); as file) {
      {{ file | fileFormat }} {{ file.size | fileSize }}
    }
  `,
})
export class FileComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
}
