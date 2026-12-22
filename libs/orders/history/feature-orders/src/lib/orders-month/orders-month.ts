import { Component, computed, inject, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { OrderMonth } from '@marketplace/orders/history/util';
import { OrdersEntry } from '../orders-entry/orders-entry';

/** What somebody bought in one month, and what it cost together. */
@Component({
  selector: 'orders-orders-month',
  imports: [MoneyPipe, OrdersEntry, TextPipe],
  template: `<header>
      <h2>{{ name() }}</h2>
      @if (month().spent.amount) {
        <span>{{
          '{amount} spent' | text: { amount: month().spent | money }
        }}</span>
      }
    </header>
    <ul>
      @for (order of month().orders; track order.id) {
        <li><orders-orders-entry [order]="order" /></li>
      }
    </ul>`,
  styles: `
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block: calc(var(--space) * 6) calc(var(--space) * 3);
    }
    h2 {
      margin: 0;
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    span {
      color: var(--color-text-muted);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class OrdersMonth {
  private readonly texts = inject(Texts);

  readonly month = input.required<OrderMonth>();

  /** Such as “March 2026”. The same on the server and in the browser. */
  protected readonly name = computed(() =>
    new Intl.DateTimeFormat(this.texts.language(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${this.month().month}-01T00:00:00Z`)),
  );
}
