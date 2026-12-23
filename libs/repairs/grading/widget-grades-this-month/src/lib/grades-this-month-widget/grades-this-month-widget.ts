import { Component, computed, inject } from '@angular/core';
import { textIn } from '@marketplace/core/catalog/util';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import {
  GradesThisMonthOptions,
  readGradesThisMonthOptions,
} from '../grades-this-month-options';

/** How the items that were graded turned out. */
@Component({
  selector: 'repairs-grades-this-month-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing has been graded yet' | text"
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
          partLabel="Grade"
          valueLabel="Items"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class GradesThisMonthWidget {
  private readonly widget = injectWidget<GradesThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GradingStore);
  protected readonly options = readGradesThisMonthOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : []) {
      const key = String(textIn(one.attributes['condition']) ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
