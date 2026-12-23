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
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import {
  BatchTotalOptions,
  readBatchTotalOptions,
} from '../batch-total-options';

/** What the groups are called. */
const BATCH_TOTAL_GROUPS: Readonly<Record<string, string>> = {
  card: 'Card',
  'bank-transfer': 'Bank transfer',
  wallet: 'Wallet',
  'gift-card': 'Gift card',
  installments: 'Installments',
};

/** What the batch comes to, by method. */
@Component({
  selector: 'treasury-batch-total-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (payments.hasValue()) {
      @if (!payments.value().items.length) {
        <ds-empty-state [heading]="'The batch is empty' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Method"
          valueLabel="Amount"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (payments.error()) {
      <core-error-message
        message="We couldn’t load the payments"
        (retry)="payments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class BatchTotalWidget {
  private readonly widget = injectWidget<BatchTotalOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PaymentApprovalsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readBatchTotalOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.payments.hasValue()
      ? (this.payments.value()?.items ?? [])
      : []) {
      const key = String(one.method ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(BATCH_TOTAL_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
