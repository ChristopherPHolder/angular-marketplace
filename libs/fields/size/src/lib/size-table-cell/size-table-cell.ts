import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readSize } from '../size';
import { SizePipe } from '../size-pipe';

/** Size in a table, one line high. */
@Component({
  selector: 'field-size-table-cell',
  imports: [SizePipe],
  template: ` {{ value() | size }} `,
})
export class SizeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSize,
  });
}
