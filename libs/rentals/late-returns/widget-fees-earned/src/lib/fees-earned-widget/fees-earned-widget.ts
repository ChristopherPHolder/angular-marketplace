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
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';
import {
  FeesEarnedOptions,
  readFeesEarnedOptions,
} from '../fees-earned-options';

/** What the groups are called. */
const FEES_EARNED_GROUPS: Readonly<Record<string, string>> = {
  reserved: 'Reserved',
  out: 'Picked up',
  late: 'Late',
  returned: 'Returned',
  cancelled: 'Cancelled',
};

/** What rentals earn, by where they stand. */
@Component({
  selector: 'rentals-fees-earned-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (rentals.hasValue()) {
      @if (!rentals.value().items.length) {
        <ds-empty-state [heading]="'There are no rentals' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Earned"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (rentals.error()) {
      <core-error-message
        message="We couldn’t load the rentals"
        (retry)="rentals.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rentals.hasValue() && !rentals.value().items.length))`,
  },
})
export class FeesEarnedWidget {
  private readonly widget = injectWidget<FeesEarnedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LateReturnsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readFeesEarnedOptions(this.widget.options);
  protected readonly rentals = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.rentals.hasValue()
      ? (this.rentals.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.price?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FEES_EARNED_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
