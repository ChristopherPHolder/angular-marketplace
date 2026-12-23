import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PreventiveStore } from '@marketplace/facilities/preventive/data-access';
import {
  NextMonthLoadOptions,
  readNextMonthLoadOptions,
} from '../next-month-load-options';

/** What the groups are called. */
const NEXT_MONTH_LOAD_GROUPS: Readonly<Record<string, string>> = {
  tool: 'Tool',
  transport: 'Transport',
  event: 'For events',
  home: 'For the home',
};

/** Equipment counted by kind. */
@Component({
  selector: 'facilities-next-month-load-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (assets.hasValue()) {
      @if (!assets.value().items.length) {
        <ds-empty-state
          [heading]="'There is no equipment' | text"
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
          partLabel="Kind"
          valueLabel="Assets"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (assets.error()) {
      <core-error-message
        message="We couldn’t load the things to lend"
        (retry)="assets.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class NextMonthLoadWidget {
  private readonly widget = injectWidget<NextMonthLoadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreventiveStore);
  private readonly texts = inject(Texts);
  protected readonly options = readNextMonthLoadOptions(this.widget.options);
  protected readonly assets = this.store.assets(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.assets.hasValue()
      ? (this.assets.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(NEXT_MONTH_LOAD_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
