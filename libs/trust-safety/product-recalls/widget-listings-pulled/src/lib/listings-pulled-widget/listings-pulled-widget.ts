import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import {
  ListingsPulledOptions,
  readListingsPulledOptions,
} from '../listings-pulled-options';

/** What the groups are called. */
const LISTINGS_PULLED_GROUPS: Readonly<Record<string, string>> = {
  low: 'Low',
  serious: 'Serious',
  dangerous: 'Dangerous',
};

/** How many sold units each level of risk touches. */
@Component({
  selector: 'trust-safety-listings-pulled-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (recalls.hasValue()) {
      @if (!recalls.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is being recalled' | text"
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
          partLabel="Risk"
          valueLabel="Units sold"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (recalls.error()) {
      <core-error-message
        message="We couldn’t load the recalls"
        (retry)="recalls.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((recalls.hasValue() && !recalls.value().items.length))`,
  },
})
export class ListingsPulledWidget {
  private readonly widget = injectWidget<ListingsPulledOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductRecallsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readListingsPulledOptions(this.widget.options);
  protected readonly recalls = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.recalls.hasValue()
      ? (this.recalls.value()?.items ?? [])
      : []) {
      const key = String(one.risk ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.sold ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(LISTINGS_PULLED_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
