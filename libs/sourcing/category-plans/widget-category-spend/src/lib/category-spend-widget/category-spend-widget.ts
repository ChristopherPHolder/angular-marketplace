import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';
import {
  CategorySpendOptions,
  readCategorySpendOptions,
} from '../category-spend-options';

/** Where the offer is, category by category. */
@Component({
  selector: 'sourcing-category-spend-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (categories.hasValue()) {
      @if (!categories.value().items.length) {
        <ds-empty-state
          [heading]="'There are no categories yet' | text"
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
          partLabel="Category"
          valueLabel="Offers"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (categories.error()) {
      <core-error-message
        message="We couldn’t load the categories"
        (retry)="categories.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class CategorySpendWidget {
  private readonly widget = injectWidget<CategorySpendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CategoryPlansStore);
  protected readonly options = readCategorySpendOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.categories.hasValue()
      ? (this.categories.value()?.items ?? [])
      : []) {
      const key = String(one.name ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.listings ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
