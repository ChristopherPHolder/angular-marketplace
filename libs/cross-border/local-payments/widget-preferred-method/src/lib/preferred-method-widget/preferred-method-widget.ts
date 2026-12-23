import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PreferredMethodOptions,
  readPreferredMethodOptions,
} from '../preferred-method-options';

/** What the groups are called. */
const PREFERRED_METHOD_GROUPS: Readonly<Record<string, string>> = {
  card: 'Card',
  'bank-transfer': 'Bank transfer',
  wallet: 'Wallet',
  'gift-card': 'Gift card',
  installments: 'Installments',
};

/** How buyers abroad pay. */
@Component({
  selector: 'cross-border-preferred-method-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (payments.hasValue()) {
      @if (!payments.value().items.length) {
        <ds-empty-state [heading]="'No payments yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Method"
          valueLabel="Payments"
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
export class PreferredMethodWidget {
  private readonly widget = injectWidget<PreferredMethodOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocalPaymentsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readPreferredMethodOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.payments.hasValue()
      ? (this.payments.value()?.items ?? [])
      : []) {
      const key = String(one.method ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(PREFERRED_METHOD_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
