import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SpendAnalysisStore } from '@marketplace/sourcing/spend-analysis/data-access';
import {
  ClassifiedShareOptions,
  readClassifiedShareOptions,
} from '../classified-share-options';

/** What the groups are called. */
const CLASSIFIED_SHARE_GROUPS: Readonly<Record<string, string>> = {
  traffic: 'Traffic',
  sales: 'Sales',
  supply: 'Supply',
  service: 'Service',
  advertising: 'Advertising',
};

/** How the measured spend is classified. */
@Component({
  selector: 'sourcing-classified-share-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!metrics.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is classified' | text"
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
          partLabel="Group"
          valueLabel="Measures"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (metrics.error()) {
      <core-error-message
        message="We couldn’t load the numbers"
        (retry)="metrics.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class ClassifiedShareWidget {
  private readonly widget = injectWidget<ClassifiedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpendAnalysisStore);
  private readonly texts = inject(Texts);
  protected readonly options = readClassifiedShareOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.metrics.hasValue()
      ? (this.metrics.value()?.items ?? [])
      : []) {
      const key = String(one.group ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CLASSIFIED_SHARE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
