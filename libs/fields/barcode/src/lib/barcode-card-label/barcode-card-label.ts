import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readBarcode } from '../barcode';

/** Barcode on a card, where there is room for a few letters. */
@Component({
  selector: 'field-barcode-card-label',
  template: ` {{ value() }} `,
})
export class BarcodeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readBarcode,
  });
}
