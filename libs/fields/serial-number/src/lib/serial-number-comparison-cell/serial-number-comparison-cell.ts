import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MaskedPipe } from '../masked-pipe';
import { readSerialNumber } from '../serial-number';

/** Serial number next to other listings. */
@Component({
  selector: 'field-serial-number-comparison-cell',
  imports: [MaskedPipe],
  template: ` {{ value() | masked }} `,
})
export class SerialNumberComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSerialNumber,
  });
}
