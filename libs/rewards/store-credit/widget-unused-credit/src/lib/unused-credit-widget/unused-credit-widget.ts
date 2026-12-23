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
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import {
  UnusedCreditOptions,
  readUnusedCreditOptions,
} from '../unused-credit-options';

/** What the groups are called. */
const UNUSED_CREDIT_GROUPS: Readonly<Record<string, string>> = {
  debit: 'Debit',
  credit: 'Credit',
};

/** Credit that was booked, by side. */
@Component({
  selector: 'rewards-unused-credit-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (ledgerEntries.hasValue()) {
      @if (!ledgerEntries.value().items.length) {
        <ds-empty-state [heading]="'No credit is open' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Side"
          valueLabel="Amount"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (ledgerEntries.error()) {
      <core-error-message
        message="We couldn’t load the entries"
        (retry)="ledgerEntries.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerEntries.hasValue() && !ledgerEntries.value().items.length))`,
  },
})
export class UnusedCreditWidget {
  private readonly widget = injectWidget<UnusedCreditOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoreCreditStore);
  private readonly texts = inject(Texts);
  protected readonly options = readUnusedCreditOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.ledgerEntries.hasValue()
      ? (this.ledgerEntries.value()?.items ?? [])
      : []) {
      const key = String(one.side ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(UNUSED_CREDIT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
