import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Offer } from '@marketplace/entities/offer/model';
import { OffersProgress } from '@marketplace/purchase/offers/ui';

/** What there is to know about this offer. */
@Component({
  selector: 'purchase-offer-page-story',
  imports: [OffersProgress, TextPipe],
  template: `<purchase-offers-progress [status]="offer().status" />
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
export class OfferPageStory {
  readonly offer = input.required<Offer>();
}
