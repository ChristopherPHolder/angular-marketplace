import { Component, computed, input } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import {
  belowAskingPrice,
  isOfferTooLate,
  OFFER_KIND,
} from '@marketplace/entities/offer/model';
import { OffersOnListing as Group } from '@marketplace/selling/offers-received/util';
import { Due } from '@marketplace/selling/parts/ui';

/** Everything people offer for one thing, the best at the top. */
@Component({
  selector: 'selling-offers-on-listing',
  imports: [
    Badge,
    Button,
    DatePipe,
    Due,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  template: `<header>
      <h2>
        <a dsLink [coreMarketLink]="'listing/details/' + group().listingId">{{
          group().name
        }}</a>
      </h2>
      <span
        >{{ 'Your price' | text }}:
        {{ group().offers[0].askingPrice | money }}</span
      >
      @if (group().answerBy; as day) {
        <selling-due [at]="day" />
      }
    </header>
    <ul>
      @for (row of rows(); track row.offer.id) {
        <li>
          <div class="amount">
            <strong>{{ row.offer.amount | money }}</strong>
            @if (row.below) {
              <small>{{ -row.below / 100 | number: percent }}</small>
            }
            @if (row.isBest) {
              <ds-badge tone="success">{{ 'Best offer' | text }}</ds-badge>
            }
          </div>
          <div class="who">
            {{ row.offer.buyerName }}
            <small>{{ row.offer.madeAt | date }}</small>
            @if (row.offer.message; as message) {
              <p>{{ message }}</p>
            }
          </div>
          @if (row.canAnswer) {
            <a
              dsButton
              size="small"
              [coreMarketLink]="
                'selling/offers-received/answer-an-offer/' + row.offer.id
              "
              >{{ 'Answer' | text }}</a
            >
          } @else {
            <core-kind-label [kind]="offerKind" [one]="row.offer" />
          }
        </li>
      }
    </ul>`,
  styles: `
    :host {
      display: block;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    header,
    .amount {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
    }
    header {
      padding: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
    header span,
    small {
      color: var(--color-text-muted);
    }
    h2 {
      flex: 1 1 12rem;
      margin: 0;
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0 calc(var(--space) * 4);
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(8rem, 14rem) minmax(0, 1fr) auto;
      align-items: center;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);

      & + li {
        border-block-start: 1px solid var(--color-border);
      }
    }
    strong {
      font-size: 1.125rem;
      font-variant-numeric: tabular-nums;
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-text-muted);
    }
    @media (width < 40rem) {
      li {
        grid-template-columns: minmax(0, 1fr) auto;
      }
      .who {
        grid-row: 2;
        grid-column: 1 / -1;
      }
    }
  `,
})
export class OffersOnListing {
  protected readonly offerKind = OFFER_KIND;
  readonly group = input.required<Group>();

  protected readonly percent: Intl.NumberFormatOptions = { style: 'percent' };
  protected readonly rows = computed(() => {
    const { offers } = this.group();
    const open = offers.filter(({ status }) => status === 'open');
    return offers.map((offer) => ({
      offer,
      below: belowAskingPrice(offer),
      isBest: open.length > 1 && offer === open[0],
      canAnswer: offer.status === 'open' && !isOfferTooLate(offer),
    }));
  });
}
