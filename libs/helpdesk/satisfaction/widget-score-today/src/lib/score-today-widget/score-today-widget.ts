import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import {
  ScoreTodayOptions,
  readScoreTodayOptions,
} from '../score-today-options';

/** What the groups are called. */
const SCORE_TODAY_GROUPS: Readonly<Record<string, string>> = {
  traffic: 'Traffic',
  sales: 'Sales',
  supply: 'Supply',
  service: 'Service',
  advertising: 'Advertising',
};

/** The measured scores, group by group. */
@Component({
  selector: 'helpdesk-score-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!metrics.value().items.length) {
        <ds-empty-state
          [heading]="'No score was measured' | text"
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
          valueLabel="Score"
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
export class ScoreTodayWidget {
  private readonly widget = injectWidget<ScoreTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SatisfactionStore);
  private readonly texts = inject(Texts);
  protected readonly options = readScoreTodayOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.metrics.hasValue()
      ? (this.metrics.value()?.items ?? [])
      : []) {
      const key = String(one.group ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.value ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SCORE_TODAY_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
