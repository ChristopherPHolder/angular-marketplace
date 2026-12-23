import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ShipmentsWithBrokerOptions,
  readShipmentsWithBrokerOptions,
} from '../shipments-with-broker-options';

/** Which broker handles most. */
@Component({
  selector: 'cross-border-shipments-with-broker-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (partners.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No brokers yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Broker"
          valueLabel="Shipments"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (partners.error()) {
      <core-error-message
        message="We couldn’t load the partners"
        (retry)="partners.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((partners.hasValue() && !rows().length))`,
  },
})
export class ShipmentsWithBrokerWidget {
  private readonly widget = injectWidget<ShipmentsWithBrokerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrokersStore);
  protected readonly options = readShipmentsWithBrokerOptions(
    this.widget.options,
  );
  protected readonly partners = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.partners.hasValue() ? (this.partners.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.orders ?? 0 }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
