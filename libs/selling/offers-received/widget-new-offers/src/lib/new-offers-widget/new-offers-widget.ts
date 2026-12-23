import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { belowAskingPrice } from '@marketplace/entities/offer/model';
import { OffersReceivedStore } from '@marketplace/selling/offers-received/data-access';
import { Due } from '@marketplace/selling/parts/ui';
import { NewOffersOptions, readNewOffersOptions } from '../new-offers-options';

/** Offers somebody waits for an answer to, the one that runs out first at the top. */
@Component({
  selector: 'selling-new-offers-widget',
  imports: [
    Due,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (offers.hasValue()) {
      <ul>
        @for (row of rows(); track row.offer.id) {
          <li>
            <a
              dsLink
              [coreMarketLink]="
                'selling/offers-received/answer-an-offer/' + row.offer.id
              "
              ><strong>{{ row.offer.amount | money }}</strong>
              {{ 'for {what}' | text: { what: row.offer.listingName } }}</a
            >
            <selling-due [at]="row.offer.expiresAt" />
            <small>{{
              (row.below ? '{percent}% below your price' : 'Your full price')
                | text: { percent: row.below }
            }}</small>
          </li>
        } @empty {
          <li>
            <ds-empty-state
              [heading]="'Every offer has an answer' | text"
              [level]="3"
            />
          </li>
        }
      </ul>
      @if (offers.value().total > rows().length) {
        <a dsLink coreMarketLink="selling/offers-received">{{
          'See all {count}' | text: { count: offers.value().total }
        }}</a>
      }
    } @else if (offers.error()) {
      <core-error-message
        message="We couldn’t load the offers"
        (retry)="offers.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0 0 calc(var(--space) * 3);
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      justify-items: start;
      gap: var(--space);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && offers.hasValue() && !rows().length`,
  },
})
export class NewOffersWidget {
  private readonly widget = injectWidget<NewOffersOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNewOffersOptions(this.widget.options);

  protected readonly offers = inject(OffersReceivedStore).list(() => ({
    sort: 'expiresAt',
    filters: { status: 'open' },
    pageSize: this.options.most,
  }));
  protected readonly rows = computed(() =>
    (this.offers.hasValue() ? this.offers.value().items : []).map((offer) => ({
      offer,
      below: belowAskingPrice(offer),
    })),
  );
}
