import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoutingRulesStore } from '@marketplace/rules-engine/routing-rules/data-access';
import {
  QueueShareOptions,
  readQueueShareOptions,
} from '../queue-share-options';

/** What the groups are called. */
const QUEUE_SHARE_GROUPS: Readonly<Record<string, string>> = {
  account: 'Account',
  order: 'Order',
  payment: 'Payment',
  listing: 'Listing',
  other: 'Something else',
};

/** What the cases are about. */
@Component({
  selector: 'rules-engine-queue-share-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (cases.hasValue()) {
      @if (!cases.value().items.length) {
        <ds-empty-state [heading]="'No cases are waiting' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Queue"
          valueLabel="Cases"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (cases.error()) {
      <core-error-message
        message="We couldn’t load the cases"
        (retry)="cases.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class QueueShareWidget {
  private readonly widget = injectWidget<QueueShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RoutingRulesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readQueueShareOptions(this.widget.options);
  protected readonly cases = this.store.cases(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.cases.hasValue()
      ? (this.cases.value()?.items ?? [])
      : []) {
      const key = String(one.topic ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(QUEUE_SHARE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
