import { Component, computed, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { sendsThings } from '@marketplace/core/selling/util';
import { Icon } from '@marketplace/design-system/icon';
import { Money } from '@marketplace/toolkit/money';
import {
  Listing,
  REGIONS,
  RegionTerms,
  deliveryCosts,
  freeFromIn,
  isSentTo,
  priceInRegion,
  regionsIn,
} from '@marketplace/entities/listing/model';

/** What it costs to have it sent, before anybody has put it in their bag. */
@Component({
  selector: 'entity-listing-delivery',
  imports: [Icon, MoneyPipe, TextPipe],
  template: `@if (isSent()) {
    <ds-icon name="truck" [size]="18" />
    <div>
      @if (home(); as home) {
        <p>
          <strong>
            @if (home.price.amount) {
              {{ 'Delivery {price}' | text: { price: home.price | money } }}
            } @else {
              {{ 'Free delivery' | text }}
            }
          </strong>
          @if (home.days; as days) {
            <span>{{ 'There in {from} to {to} days' | text: days }}</span>
          }
        </p>
      }
      @if (freeFrom(); as amount) {
        <p>
          {{
            'Free from an order of {amount}'
              | text: { amount: money(amount) | money }
          }}
        </p>
      }
      @if (regions().length) {
        <details>
          <summary>{{ 'Where it is sent' | text }}</summary>
          <dl>
            @for (region of regions(); track region.label) {
              <dt>
                {{ region.label | text }}
                @if (region.price; as price) {
                  <small>{{
                    'Costs {price} there' | text: { price: price | money }
                  }}</small>
                }
              </dt>
              <dd>
                @if (region.shipping) {
                  {{ money(region.shipping) | money }}
                } @else {
                  {{ 'Free' | text }}
                }
              </dd>
              <dd class="days">
                {{
                  'There in {from} to {to} days'
                    | text: { from: region.fromDays, to: region.toDays }
                }}
              </dd>
            }
          </dl>
        </details>
      }
    </div>
  }`,
  styles: `
    :host {
      display: flex;
      gap: calc(var(--space) * 2.5);
      font-size: 0.875rem;
    }
    :host:empty {
      display: none;
    }
    ds-icon {
      flex: none;
      margin-block-start: 0.1em;
      color: var(--color-text-muted);
    }
    div {
      flex: 1;
      min-inline-size: 0;
    }
    p,
    dl,
    dd {
      margin: 0;
    }
    p,
    dt,
    summary {
      color: var(--color-text-muted);
    }
    strong {
      margin-inline-end: calc(var(--space) * 1.5);
      color: var(--color-text);
      font-weight: 600;
    }
    summary {
      inline-size: fit-content;
      padding-block: var(--space);
      cursor: pointer;
    }
    dl {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      align-items: baseline;
      gap: calc(var(--space) * 1.5) calc(var(--space) * 3);
      padding-block: var(--space);
    }
    dd {
      font-variant-numeric: tabular-nums;
      text-align: end;
    }
    small {
      display: block;
    }
    small,
    .days {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class ListingDelivery {
  private readonly configuration = inject(MarketStore).configuration;

  readonly listing = input.required<Listing>();
  readonly quantity = input(1);
  /**
   * What the seller asks for one, whatever version of it this is. Without it,
   * nothing is said about a price of its own somewhere else.
   */
  readonly usual = input<Money>();

  protected readonly isSent = computed(() =>
    sendsThings(this.configuration().selling?.checkout),
  );
  /** For whoever lives in the same country, as most of them do. */
  protected readonly home = computed(() => {
    const [listing, quantity] = [this.listing(), this.quantity()];
    const wish = { mode: 'parcel' };
    return isSentTo(listing, wish)
      ? deliveryCosts([{ listing, quantity }], wish)
      : undefined;
  });
  protected readonly freeFrom = computed(() =>
    freeFromIn(this.listing().attributes),
  );
  protected readonly regions = computed(() => {
    const terms = regionsIn(this.listing().attributes);
    return REGIONS.flatMap(({ region, label }) => {
      const found = terms.find((one) => one.region === region);
      return found ? [{ ...found, label, price: this.priceIn(found) }] : [];
    });
  });

  private priceIn(terms: RegionTerms): Money | undefined {
    const [{ price }, usual] = [this.listing(), this.usual()];
    if (!usual) return undefined;
    const there = priceInRegion(terms, usual, price);
    return there.amount === price.amount ? undefined : there;
  }

  protected money(amount: number) {
    return { amount, currency: this.listing().price.currency };
  }
}
