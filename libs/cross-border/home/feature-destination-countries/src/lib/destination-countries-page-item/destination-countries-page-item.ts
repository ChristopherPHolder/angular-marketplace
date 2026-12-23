import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Market } from '@marketplace/entities/market/model';
import { MarketTitlePipe } from '@marketplace/entities/market/ui';

/** Tells one of the markets from the others, and what it says. */
@Component({
  selector: 'cross-border-destination-countries-page-item',
  imports: [Image, MarketLink, MarketTitlePipe],
  template: `<ds-image [src]="tradingMarket().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'cross-border/home/country-file/' + tradingMarket().id
        "
        >{{ tradingMarket() | marketTitle }}</a
      >
      <small>
        <span>{{ tradingMarket().clientName }}</span>
      </small>
      @if (tradingMarket().claim; as claim) {
        <p>{{ claim }}</p>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class DestinationCountriesPageItem {
  readonly tradingMarket = input.required<Market>();
}
