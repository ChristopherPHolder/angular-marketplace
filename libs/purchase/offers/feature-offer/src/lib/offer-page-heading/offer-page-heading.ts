import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferHighlight,
  OfferLabel,
  OfferTitlePipe,
} from '@marketplace/entities/offer/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'purchase-offer-page-heading',
  imports: [
    Icon,
    MarketLink,
    OfferHighlight,
    OfferLabel,
    OfferTitlePipe,
    TextPipe,
  ],
  template: `<a class="back" coreMarketLink="purchase/offers/my-offers">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'My offers' | text }}
    </a>
    <div class="names">
      <h1>{{ offer() | offerTitle }}</h1>
      <entity-offer-label [offer]="offer()" />
    </div>
    <entity-offer-highlight [offer]="offer()" />
    <div class="actions"><ng-content /></div>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 24px;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .names,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class OfferPageHeading {
  readonly offer = input.required<Offer>();
}
