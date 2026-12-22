import { Component, computed, inject, input } from '@angular/core';
import { TicketDocument } from '@marketplace/core/documents/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentPage } from '../parts/document-page/document-page';

/** Lets one person in. Works from a phone as well as on paper. */
@Component({
  selector: 'core-ticket',
  imports: [DatePipe, DocumentBarcode, DocumentFacts, DocumentPage],
  template: `
    @let one = document();
    <core-document-page paper="a6">
      <h1>{{ one.title }}</h1>
      <p class="when">
        <strong>{{ one.date | date: 'full' }}, {{ one.time }}</strong>
        <span>{{ one.venue }}</span>
      </p>
      <core-document-facts [facts]="facts()" />
      <core-document-barcode [code]="one.code" />
    </core-document-page>
  `,
  styleUrl: './ticket.scss',
})
export class Ticket {
  readonly document = input.required<TicketDocument>();

  private readonly texts = inject(Texts);
  protected readonly facts = computed(() => {
    const { holder, facts = [], price } = this.document();
    return [
      { label: 'Name', value: holder },
      ...facts,
      ...(price ? [{ label: 'Price', value: this.texts.money(price) }] : []),
    ];
  });
}
