import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import {
  RegionalSpreadOptions,
  readRegionalSpreadOptions,
} from '../regional-spread-options';

/** How the suppliers spread over countries. */
@Component({
  selector: 'sourcing-regional-spread-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (suppliers.hasValue()) {
      @if (!suppliers.value().items.length) {
        <ds-empty-state
          [heading]="'No supplier is known yet' | text"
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
          partLabel="Country"
          valueLabel="Suppliers"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (suppliers.error()) {
      <core-error-message
        message="We couldn’t load the suppliers"
        (retry)="suppliers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class RegionalSpreadWidget {
  private readonly widget = injectWidget<RegionalSpreadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierDiscoveryStore);
  protected readonly options = readRegionalSpreadOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.suppliers.hasValue()
      ? (this.suppliers.value()?.items ?? [])
      : []) {
      const key = String(one.country ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
