import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MaskedPipe } from '../masked-pipe';
import { readSerialNumber } from '../serial-number';

/** Serial number in a table, one line high. */
@Component({
  selector: 'field-serial-number-table-cell',
  imports: [MaskedPipe],
  template: ` <code>{{ value() | masked }}</code> `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class SerialNumberTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSerialNumber,
  });
}
