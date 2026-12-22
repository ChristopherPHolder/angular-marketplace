import { Component, computed, inject, input } from '@angular/core';
import { DocumentBasics, DocumentFact } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentFacts } from './document-facts';
import { DocumentPartyView } from './document-party';

/** What it is, whose it is, for whom, and its number and date. */
@Component({
  selector: 'core-document-head',
  imports: [DocumentFacts, DocumentPartyView, TextPipe],
  template: `
    @let one = document();
    <h1>{{ name() | text }}</h1>
    <div class="parties">
      <core-document-party [heading]="sellerRole()" [party]="one.seller" />
      @if (one.customer; as customer) {
        <core-document-party [heading]="customerRole()" [party]="customer" />
      }
    </div>
    <core-document-facts [facts]="facts()" />
  `,
  styles: `
    :host {
      display: grid;
      gap: 6mm;
    }

    h1 {
      margin: 0;
      font: 700 20pt/1.2 var(--font-heading);
    }

    .parties {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 6mm;
    }
  `,
})
export class DocumentHead {
  /** What it is, such as "Invoice". */
  readonly name = input.required<string>();
  readonly document = input.required<DocumentBasics>();
  readonly sellerRole = input('Seller');
  readonly customerRole = input('Customer');
  /** After the number and the date, before those of the document. */
  readonly extra = input<readonly DocumentFact[]>([]);

  private readonly texts = inject(Texts);
  protected readonly facts = computed<readonly DocumentFact[]>(() => {
    const { number, date, facts = [] } = this.document();
    return [
      { label: 'Number', value: number },
      { label: 'Date', value: this.texts.date(date) },
      ...this.extra(),
      ...facts,
    ];
  });
}
