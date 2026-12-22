import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MaskedPipe } from '../masked-pipe';
import { readSerialNumber } from '../serial-number';

/** Serial number on a card, where there is room for a few letters. */
@Component({
  selector: 'field-serial-number-card-label',
  imports: [MaskedPipe],
  template: ` {{ value() | masked }} `,
})
export class SerialNumberCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSerialNumber,
  });
}
