import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MarkdownsStore } from '@marketplace/planning/markdowns/data-access';
import {
  MarginGivenOptions,
  readMarginGivenOptions,
} from '../margin-given-options';

/** What the groups are called. */
const MARGIN_GIVEN_GROUPS: Readonly<Record<string, string>> = {
  month: 'Monthly',
  quarter: 'Every three months',
  year: 'Yearly',
};

/** Markdown plans counted by period. */
@Component({
  selector: 'planning-margin-given-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (plans.hasValue()) {
      @if (!plans.value().items.length) {
        <ds-empty-state [heading]="'There are no plans' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Period"
          valueLabel="Plans"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (plans.error()) {
      <core-error-message
        message="We couldn’t load the plans"
        (retry)="plans.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class MarginGivenWidget {
  private readonly widget = injectWidget<MarginGivenOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MarkdownsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readMarginGivenOptions(this.widget.options);
  protected readonly plans = this.store.plans(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.plans.hasValue()
      ? (this.plans.value()?.items ?? [])
      : []) {
      const key = String(one.period ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(MARGIN_GIVEN_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
