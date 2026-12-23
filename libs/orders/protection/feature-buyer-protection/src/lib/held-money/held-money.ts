import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { Link } from '@marketplace/design-system/link';
import { ProtectionStore } from '@marketplace/orders/protection/data-access';
import { sumMoney } from '@marketplace/toolkit/money';

/** Whoever is signed in sees how much of theirs waits with us now, and for what. */
@Component({
  selector: 'orders-held-money',
  imports: [Link, MarketLink, MoneyPipe, TextPipe],
  template: `@if (orders().length) {
    <h2>{{ 'Your money with us right now' | text }}</h2>
    <p class="sum">{{ sum() | money }}</p>
    <ul>
      @for (order of orders(); track order.id) {
        <li>
          <a dsLink [coreMarketLink]="'orders/history/order/' + order.id">{{
            order.lines[0]?.listingName ?? order.number
          }}</a>
          <span>{{ order.total | money }}</span>
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0;
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    .sum {
      margin: calc(var(--space) * 1) 0 calc(var(--space) * 3);
      font: 600 2rem / 1.2 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
    }
    a {
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }
  `,
})
export class HeldMoney {
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  private readonly held = inject(ProtectionStore).list(() =>
    this.session.user()
      ? {
          filters: { status: 'paid,preparing,ready,shipped' },
          sort: '-placedAt',
          pageSize: 20,
        }
      : undefined,
  );
  /** Nothing to say while it loads or fails: the page works without it. */
  protected readonly orders = computed(() =>
    this.held.hasValue() ? this.held.value().items : [],
  );
  protected readonly sum = computed(() =>
    sumMoney(
      this.orders().map(({ total }) => total),
      this.market.configuration().currency,
    ),
  );
}
