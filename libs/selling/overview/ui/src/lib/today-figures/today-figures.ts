import { Component, computed, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Order } from '@marketplace/entities/order/model';
import { todayOf } from '@marketplace/selling/overview/util';

/** What came in until now, and whether that is usual at this hour. */
@Component({
  selector: 'selling-today-figures',
  imports: [DatePipe, Link, MarketLink, MoneyPipe, TextPipe],
  template: `@let day = today();
    <p class="amount">{{ money(day.amount) | money }}</p>
    <p>
      {{
        (day.orders === 1 ? '1 order' : '{count} orders')
          | text: { count: day.orders }
      }}
    </p>
    @if (day.usual; as usual) {
      <div class="bar" aria-hidden="true">
        <span [style.inline-size.%]="share()"></span>
      </div>
      <p>
        {{
          'Usual at this hour: {amount}'
            | text: { amount: (money(usual) | money) }
        }}
      </p>
    }
    @if (day.latest; as latest) {
      <p>
        {{ 'Sold last' | text }}:
        <a dsLink [coreMarketLink]="'selling/sales/sale/' + latest.id">{{
          latest.lines[0]?.listingName ?? latest.number
        }}</a
        >, {{ latest.placedAt | date }}
      </p>
    } @else {
      <p>{{ 'Your first sale will stand here.' | text }}</p>
    }`,
  styles: `
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    .amount {
      color: var(--color-text);
      font: 700 2.25rem / 1.2 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    .bar {
      block-size: calc(var(--space) * 2);
      margin-block: calc(var(--space) * 3) var(--space);
      border-radius: 999px;
      background: var(--color-border);
      overflow: hidden;
    }
    .bar span {
      display: block;
      block-size: 100%;
      background: var(--color-primary);
    }
  `,
})
export class TodayFigures {
  private readonly currency = inject(MarketStore).configuration().currency;
  /** Of the last weeks, to know what is usual. */
  readonly orders = input.required<readonly Order[]>();

  protected readonly today = computed(() => todayOf(this.orders(), new Date()));
  /** Full once today is as good as usual. */
  protected readonly share = computed(() => {
    const { amount, usual } = this.today();
    return usual ? Math.min(100, Math.round((amount / usual) * 100)) : 0;
  });

  protected money(amount: number) {
    return { amount, currency: this.currency };
  }
}
