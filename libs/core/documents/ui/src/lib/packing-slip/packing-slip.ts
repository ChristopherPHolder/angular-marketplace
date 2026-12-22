import { Component, input } from '@angular/core';
import { PackingSlipDocument } from '@marketplace/core/documents/util';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentHead } from '../parts/document-head';
import { DocumentItems } from '../parts/document-items';
import { DocumentPage } from '../parts/document-page/document-page';

/** Goes into the parcel, and helps to pack it. */
@Component({
  selector: 'core-packing-slip',
  imports: [DocumentBarcode, DocumentHead, DocumentItems, DocumentPage],
  template: `
    @let one = document();
    <core-document-page>
      <core-document-head
        name="Packing slip"
        customerRole="Deliver to"
        [document]="one"
      />
      <core-document-items [items]="one.items" />
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
      <core-document-barcode [code]="one.number" />
    </core-document-page>
  `,
})
export class PackingSlip {
  readonly document = input.required<PackingSlipDocument>();
}
