import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Offer } from '@marketplace/entities/offer/model';
import { OfferTile } from '@marketplace/entities/offer/ui';

/** A few other offers. Not there when this is the only one. */
@Component({
  selector: 'purchase-offer-page-related-section',
  imports: [OfferTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More offers' | text }}</h2>
    <ul>
      @for (offer of items(); track offer.id) {
        <li>
          <entity-offer-tile
            [offer]="offer"
            [link]="'purchase/offers/offer/' + offer.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class OfferPageRelatedSection {
  readonly items = input.required<readonly Offer[]>();
}
