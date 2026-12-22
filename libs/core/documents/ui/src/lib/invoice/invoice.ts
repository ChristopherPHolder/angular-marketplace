import { Component, computed, inject, input } from '@angular/core';
import { InvoiceDocument } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentHead } from '../parts/document-head';
import { DocumentLines } from '../parts/document-lines';
import { DocumentPage } from '../parts/document-page/document-page';

/** Asks for money, with everything a tax office wants to see. */
@Component({
  selector: 'core-invoice',
  imports: [DocumentFacts, DocumentHead, DocumentLines, DocumentPage, TextPipe],
  template: `
    @let one = document();
    <core-document-page>
      <core-document-head name="Invoice" [document]="one" [extra]="dates()" />
      <core-document-lines [document]="one" />
      @if (one.payment; as payment) {
        <h2>{{ 'How to pay' | text }}</h2>
        <core-document-facts [facts]="payment" />
      }
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
    </core-document-page>
  `,
  styleUrl: '../parts/document-text.scss',
})
export class Invoice {
  readonly document = input.required<InvoiceDocument>();
  private readonly texts = inject(Texts);
  protected readonly dates = computed(() => [
    { label: 'Pay by', value: this.texts.date(this.document().due) },
  ]);
}
