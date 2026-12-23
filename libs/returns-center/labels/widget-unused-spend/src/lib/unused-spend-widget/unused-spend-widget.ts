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
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';
import {
  UnusedSpendOptions,
  readUnusedSpendOptions,
} from '../unused-spend-options';

/** What the groups are called. */
const UNUSED_SPEND_GROUPS: Readonly<Record<string, string>> = {
  preparing: 'Being prepared',
  sent: 'On its way',
  delayed: 'Delayed',
  'out-for-delivery': 'Arrives today',
  delivered: 'Delivered',
  returned: 'Sent back',
  lost: 'Lost',
  cancelled: 'Cancelled',
};

/** What labels cost, by where the parcel is. */
@Component({
  selector: 'returns-center-unused-spend-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (shipments.hasValue()) {
      @if (!shipments.value().items.length) {
        <ds-empty-state [heading]="'No label was bought' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Cost"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (shipments.error()) {
      <core-error-message
        message="We couldn’t load the deliveries"
        (retry)="shipments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class UnusedSpendWidget {
  private readonly widget = injectWidget<UnusedSpendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LabelsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readUnusedSpendOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.shipments.hasValue()
      ? (this.shipments.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.cost?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(UNUSED_SPEND_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
