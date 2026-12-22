import { Component, computed, inject } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import { sumsBack } from '@marketplace/orders/refunds/util';

/** What came back this year. Not there while nothing did. */
@Component({
  selector: 'orders-refunds-year',
  imports: [MoneyPipe, Stat, StatGroup, TextPipe],
  template: `@if (sums().length) {
    <ds-stat-group>
      @for (sum of sums(); track sum.currency) {
        <ds-stat
          [label]="'Came back in {year}' | text: { year }"
          [value]="sum | money"
        />
      }
    </ds-stat-group>
  }`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 6);
    }
    :host:empty {
      display: none;
    }
  `,
})
export class RefundsYear {
  protected readonly year = new Date().getFullYear();
  private readonly payments = inject(RefundsStore).list(() => ({
    filters: {
      status: 'refunded,partly-refunded',
      createdAt: `${this.year}-01-01T00:00:00Z..${this.year + 1}-01-01T00:00:00Z`,
    },
    pageSize: 100,
  }));
  protected readonly sums = computed(() =>
    sumsBack(this.payments.hasValue() ? this.payments.value().items : []),
  );
}
