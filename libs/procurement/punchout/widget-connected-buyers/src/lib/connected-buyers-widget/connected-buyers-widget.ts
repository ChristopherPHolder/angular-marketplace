import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';
import {
  ConnectedBuyersOptions,
  readConnectedBuyersOptions,
} from '../connected-buyers-options';

/** What the groups are called. */
const CONNECTED_BUYERS_GROUPS: Readonly<Record<string, string>> = {
  setup: 'Being set up',
  connected: 'Connected',
  failing: 'Has problems',
  off: 'Switched off',
};

/** How many buyer systems are connected, and in which state. */
@Component({
  selector: 'procurement-connected-buyers-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (sourceConnections.hasValue()) {
      @if (!sourceConnections.value().items.length) {
        <ds-empty-state
          [heading]="'No system is connected yet' | text"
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
          valueLabel="Connections"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (sourceConnections.error()) {
      <core-error-message
        message="We couldn’t load the connected sources"
        (retry)="sourceConnections.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class ConnectedBuyersWidget {
  private readonly widget = injectWidget<ConnectedBuyersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PunchoutStore);
  private readonly texts = inject(Texts);
  protected readonly options = readConnectedBuyersOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.sourceConnections.hasValue()
      ? (this.sourceConnections.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CONNECTED_BUYERS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
