import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import {
  NextArrivalsOptions,
  readNextArrivalsOptions,
} from '../next-arrivals-options';

/** Which places take in deliveries, by town. */
@Component({
  selector: 'procurement-next-arrivals-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (addresses.hasValue()) {
      @if (!addresses.value().items.length) {
        <ds-empty-state
          [heading]="'No delivery point is set up' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Town"
          valueLabel="Delivery points"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (addresses.error()) {
      <core-error-message
        message="We couldn’t load the addresses"
        (retry)="addresses.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((addresses.hasValue() && !addresses.value().items.length))`,
  },
})
export class NextArrivalsWidget {
  private readonly widget = injectWidget<NextArrivalsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryPointsStore);
  protected readonly options = readNextArrivalsOptions(this.widget.options);
  protected readonly addresses = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.addresses.hasValue()
      ? (this.addresses.value()?.items ?? [])
      : []) {
      const key = String(one.city ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
