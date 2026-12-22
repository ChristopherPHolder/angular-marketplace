import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Offer } from '@marketplace/entities/offer/model';
import { OfferHighlight } from '@marketplace/entities/offer/ui';
import { OffersProgress } from '@marketplace/purchase/offers/ui';

/** What there is to know about this offer. */
@Component({
  selector: 'purchase-offer-page-main-section',
  imports: [OfferHighlight, OffersProgress, TextPipe],
  template: `<purchase-offers-progress [status]="offer().status" />
    <entity-offer-highlight [offer]="offer()" />
    @if (offer().message; as message) {
      <section>
        <h2>{{ 'Message' | text }}</h2>
        <p>{{ message }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class OfferPageMainSection {
  readonly offer = input.required<Offer>();
}
