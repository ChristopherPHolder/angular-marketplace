import { Component, input } from '@angular/core';
import { PriceTagDocument } from '@marketplace/core/documents/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentPage } from '../parts/document-page/document-page';

/** Hangs on a thing or stands in front of it. */
@Component({
  selector: 'core-price-tag',
  imports: [DocumentBarcode, DocumentPage, MoneyPipe, TextPipe],
  template: `
    @let one = document();
    <core-document-page paper="tag">
      <h1>{{ one.title }}</h1>
      @if (one.details) {
        <p>{{ one.details }}</p>
      }
      <p class="price">
        @if (one.before; as before) {
          <s
            [attr.aria-label]="
              'Before: {price}' | text: { price: (before | money) }
            "
          >
            {{ before | money }}
          </s>
        }
        <strong>{{ one.price | money }}</strong>
        @if (one.unitPrice) {
          <small>{{ one.unitPrice }}</small>
        }
      </p>
      @if (one.code; as code) {
        <core-document-barcode [code]="code" />
      }
    </core-document-page>
  `,
  styleUrl: './price-tag.scss',
})
export class PriceTag {
  readonly document = input.required<PriceTagDocument>();
}
