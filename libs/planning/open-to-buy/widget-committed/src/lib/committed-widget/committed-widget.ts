import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import { CommittedOptions, readCommittedOptions } from '../committed-options';

/** What the groups are called. */
const COMMITTED_GROUPS: Readonly<Record<string, string>> = {
  month: 'Month',
  quarter: 'Quarter',
  year: 'Year',
};

/** What is committed, period by period. */
@Component({
  selector: 'planning-committed-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (budgets.hasValue()) {
      @if (!budgets.value().items.length) {
        <ds-empty-state [heading]="'Nothing is committed' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Period"
          valueLabel="Spent"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (budgets.error()) {
      <core-error-message
        message="We couldn’t load the budgets"
        (retry)="budgets.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((budgets.hasValue() && !budgets.value().items.length))`,
  },
})
export class CommittedWidget {
  private readonly widget = injectWidget<CommittedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OpenToBuyStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCommittedOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly format = computed(() => ({
    style: 'currency' as const,
    currency: this.currency(),
    maximumFractionDigits: 0,
  }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.budgets.hasValue()
      ? (this.budgets.value()?.items ?? [])
      : []) {
      const key = String(one.period ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.spent?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(COMMITTED_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
