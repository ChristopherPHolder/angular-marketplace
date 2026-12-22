import { Component, computed, inject, input } from '@angular/core';
import { QuoteDocument } from '@marketplace/core/documents/util';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentHead } from '../parts/document-head';
import { DocumentLines } from '../parts/document-lines';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentSignatures } from '../parts/document-signatures';

/** An offer somebody can accept until a date. */
@Component({
  selector: 'core-quote',
  imports: [DocumentHead, DocumentLines, DocumentPage, DocumentSignatures],
  template: `
    @let one = document();
    <core-document-page>
      <core-document-head name="Quote" [document]="one" [extra]="dates()" />
      <core-document-lines [document]="one" />
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
      <core-document-signatures [roles]="['Accepted']" />
    </core-document-page>
  `,
})
export class Quote {
  readonly document = input.required<QuoteDocument>();
  private readonly texts = inject(Texts);
  protected readonly dates = computed(() => [
    {
      label: 'Valid until',
      value: this.texts.date(this.document().validUntil),
    },
  ]);
}
