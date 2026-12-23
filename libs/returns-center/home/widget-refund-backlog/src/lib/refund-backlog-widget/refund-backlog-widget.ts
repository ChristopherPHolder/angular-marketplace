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
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import {
  RefundBacklogOptions,
  readRefundBacklogOptions,
} from '../refund-backlog-options';

/** What the groups are called. */
const REFUND_BACKLOG_GROUPS: Readonly<Record<string, string>> = {
  open: 'Open',
  'waiting-for-seller': 'Waiting for the seller',
  'waiting-for-buyer': 'Waiting for the buyer',
  escalated: 'We are looking into it',
  decided: 'Decided',
  withdrawn: 'Withdrawn',
};

/** Money claimed, by where the claim stands. */
@Component({
  selector: 'returns-center-refund-backlog-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (claims.hasValue()) {
      @if (!claims.value().items.length) {
        <ds-empty-state [heading]="'No refunds wait' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Amount"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (claims.error()) {
      <core-error-message
        message="We couldn’t load the claims"
        (retry)="claims.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class RefundBacklogWidget {
  private readonly widget = injectWidget<RefundBacklogOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly texts = inject(Texts);
  protected readonly options = readRefundBacklogOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.claims.hasValue()
      ? (this.claims.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(REFUND_BACKLOG_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
