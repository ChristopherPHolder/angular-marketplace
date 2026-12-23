import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';
import {
  BalanceCardOptions,
  readBalanceCardOptions,
} from '../balance-card-options';

/** What a seller has earned, and what is still on its way. */
@Component({
  selector: 'earnings-balance-card-widget',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-stat-group divided>
      @for (figure of figures(); track figure.label) {
        <ds-stat
          [label]="figure.label | text"
          [value]="figure.value | number"
        />
      }
    </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class BalanceCardWidget {
  private readonly widget = injectWidget<BalanceCardOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BalanceStore);
  private readonly payments = this.store.list(() => ({
    sort: '-createdAt',
    pageSize: 100,
  }));
  protected readonly options = readBalanceCardOptions(this.widget.options);
  private readonly count1 = computed(() =>
    (this.payments.hasValue() ? (this.payments.value()?.items ?? []) : [])
      .filter(({ status }) => status === 'paid')
      .reduce((sum, { amount }) => sum + amount.amount, 0),
  );
  private readonly count2 = computed(() =>
    (this.payments.hasValue() ? (this.payments.value()?.items ?? []) : [])
      .filter(({ status }) => status === 'pending' || status === 'authorized')
      .reduce((sum, { amount }) => sum + amount.amount, 0),
  );
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Paid to you', value: this.count1() ?? 0 },
    { label: 'Still on its way', value: this.count2() ?? 0 },
  ]);
}
