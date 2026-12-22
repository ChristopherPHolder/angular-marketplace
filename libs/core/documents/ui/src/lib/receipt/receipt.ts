import { Component, input } from '@angular/core';
import { ReceiptDocument } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentHead } from '../parts/document-head';
import { DocumentLines } from '../parts/document-lines';
import { DocumentPage } from '../parts/document-page/document-page';

/** Proof of a payment, narrow enough for the printer at a till. */
@Component({
  selector: 'core-receipt',
  imports: [
    DocumentBarcode,
    DocumentHead,
    DocumentLines,
    DocumentPage,
    TextPipe,
  ],
  template: `
    @let one = document();
    <core-document-page paper="roll">
      <core-document-head name="Receipt" [document]="one" />
      <core-document-lines [document]="one" />
      <p>{{ 'Paid with {way}' | text: { way: one.paidWith } }}</p>
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
      <core-document-barcode [code]="one.number" />
    </core-document-page>
  `,
})
export class Receipt {
  readonly document = input.required<ReceiptDocument>();
}
