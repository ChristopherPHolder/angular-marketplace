import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { GoodwillStore } from '@marketplace/customers/goodwill/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  GoodwillThisMonthOptions,
  readGoodwillThisMonthOptions,
} from '../goodwill-this-month-options';

/** What was given away to make people happy. */
@Component({
  selector: 'customers-goodwill-this-month-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (promotions.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'Nothing was given away' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Offers"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (promotions.error()) {
      <core-error-message
        message="We couldn’t load the promotions"
        (retry)="promotions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !rows().length))`,
  },
})
export class GoodwillThisMonthWidget {
  private readonly widget = injectWidget<GoodwillThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GoodwillStore);
  protected readonly options = readGoodwillThisMonthOptions(
    this.widget.options,
  );
  protected readonly promotions = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() => {
    const items = this.promotions.hasValue()
      ? (this.promotions.value()?.items ?? [])
      : [];
    const groups = [
      ['amount', 'Money off'],
      ['free-delivery', 'Free delivery'],
      ['reward', 'A reward'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items.filter((one) => one.kind === value).length,
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
