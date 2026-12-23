import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractorsStore } from '@marketplace/facilities/contractors/data-access';
import {
  ResponseTimeOptions,
  readResponseTimeOptions,
} from '../response-time-options';

/** What the groups are called. */
const RESPONSE_TIME_GROUPS: Readonly<Record<string, string>> = {
  proposed: 'Proposed',
  approved: 'Approved',
  paused: 'Paused',
  blocked: 'Blocked',
};

/** Contractors counted by state. */
@Component({
  selector: 'facilities-response-time-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (suppliers.hasValue()) {
      @if (!suppliers.value().items.length) {
        <ds-empty-state
          [heading]="'There are no contractors' | text"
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
          partLabel="State"
          valueLabel="Contractors"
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
export class ResponseTimeWidget {
  private readonly widget = injectWidget<ResponseTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ContractorsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readResponseTimeOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.suppliers.hasValue()
      ? (this.suppliers.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(RESPONSE_TIME_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
