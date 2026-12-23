import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { AuctionSale } from '@marketplace/entities/auction-sale/model';

/** What there is to know about this auction. */
@Component({
  selector: 'sourcing-reverse-auction-page-story',
  imports: [TextPipe],
  template: `<section>
    <h2>{{ 'About' | text }}</h2>
    <p>{{ auctionSale().about }}</p>
  </section> `,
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
export class ReverseAuctionPageStory {
  readonly auctionSale = input.required<AuctionSale>();
}
