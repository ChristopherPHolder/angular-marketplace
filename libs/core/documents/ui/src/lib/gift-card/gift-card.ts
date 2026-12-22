import { Component, input } from '@angular/core';
import { GiftCardDocument } from '@marketplace/core/documents/util';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentPage } from '../parts/document-page/document-page';

/** A present to print at home and put into an envelope. */
@Component({
  selector: 'core-gift-card',
  imports: [DatePipe, DocumentBarcode, DocumentPage, MoneyPipe, TextPipe],
  template: `
    @let one = document();
    <core-document-page paper="card">
      <p>{{ one.shop }}</p>
      <h1>{{ 'Gift card' | text }}</h1>
      <p class="value">{{ one.value | money }}</p>
      @if (one.receiver) {
        <p>{{ 'For {name}' | text: { name: one.receiver } }}</p>
      }
      @if (one.message) {
        <blockquote>{{ one.message }}</blockquote>
      }
      @if (one.giver) {
        <p>{{ 'By {name}' | text: { name: one.giver } }}</p>
      }
      <core-document-barcode [code]="one.code" />
      @if (one.validUntil; as end) {
        <small>{{ 'Valid until {date}' | text: { date: (end | date) } }}</small>
      }
    </core-document-page>
  `,
  styleUrl: './gift-card.scss',
})
export class GiftCard {
  readonly document = input.required<GiftCardDocument>();
}
