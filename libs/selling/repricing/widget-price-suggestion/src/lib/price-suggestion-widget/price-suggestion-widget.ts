import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RepricingStore } from '@marketplace/selling/repricing/data-access';
import { MarketScale } from '@marketplace/selling/repricing/ui';
import { Suggested, suggestionsFor } from '@marketplace/selling/repricing/util';
import {
  PriceSuggestionOptions,
  readPriceSuggestionOptions,
} from '../price-suggestion-options';

/** The one price that is furthest from where it should be. On the page of a listing, only its own. */
@Component({
  selector: 'selling-price-suggestion-widget',
  imports: [
    Button,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MarketScale,
    MoneyPipe,
    TextPipe,
  ],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (all(); as found) {
      @if (found[0]; as best) {
        <p>
          <strong>{{ best.listing.title }}</strong
          ><br />
          {{ best.next.reason.text | text: best.next.reason.values }}
        </p>
        <selling-market-scale
          [market]="best.market"
          [now]="best.listing.price.amount"
          [next]="best.next.amount"
          [currency]="best.listing.price.currency"
        />
        @if (work.problem(); as problem) {
          <p role="alert">{{ problem | text }}</p>
        }
        <button
          dsButton
          type="button"
          [loading]="work.isBusy()"
          (click)="take(best)"
        >
          {{
            'Make it {price}'
              | text
                : {
                    price:
                      ({
                        amount: best.next.amount,
                        currency: best.listing.price.currency,
                      } | money),
                  }
          }}
        </button>
        @if (found.length > 1) {
          <a dsLink coreMarketLink="selling/repricing/price-suggestions">{{
            'See all {count}' | text: { count: found.length }
          }}</a>
        }
      } @else {
        <p>{{ 'Your prices are fine' | text }}</p>
      }
    } @else if (listings.error() ?? market.error()) {
      <core-error-message
        message="We couldn’t compare your prices"
        (retry)="listings.reload(); market.reload()"
      />
    } @else {
      <ds-loading-state like="text" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    :host([hidden]) {
      display: none;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    selling-market-scale {
      justify-self: stretch;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && all()?.length === 0` },
})
export class PriceSuggestionWidget {
  private readonly widget = injectWidget<PriceSuggestionOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPriceSuggestionOptions(this.widget.options);

  private readonly store = inject(RepricingStore);
  protected readonly listings = this.store.listings();
  protected readonly market = this.store.prices();
  protected readonly all = computed(() => {
    if (!this.listings.hasValue() || !this.market.hasValue()) return undefined;
    const only = this.widget.context['listingId'];
    return suggestionsFor(this.listings.value(), this.market.value()).filter(
      ({ listing }) => !only || listing.id === only,
    );
  });
  protected readonly work = new Attempt(
    'We couldn’t change the price. Try it again in a moment.',
  );

  protected take({ listing, next }: Suggested): Promise<boolean> {
    return this.work.run(() => this.store.changePrice(listing, next.amount));
  }
}
