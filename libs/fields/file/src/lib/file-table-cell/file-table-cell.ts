import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Link } from '@marketplace/design-system/link';
import { FileValue, readFile } from '../file';

/** File in a table, one line high. */
@Component({
  selector: 'field-file-table-cell',
  imports: [Link],
  template: `
    @if (value(); as file) {
      @if (file.url) {
        <a dsLink look="quiet" [attr.download]="file.name" [href]="file.url">{{
          file.name
        }}</a>
      } @else {
        {{ file.name }}
      }
    }
  `,
})
export class FileTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
}
