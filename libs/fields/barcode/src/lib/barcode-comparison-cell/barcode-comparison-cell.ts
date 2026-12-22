import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readBarcode } from '../barcode';

/** Barcode next to other listings. */
@Component({
  selector: 'field-barcode-comparison-cell',
  template: ` <code>{{ value() }}</code> `,
})
export class BarcodeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readBarcode,
  });
}
