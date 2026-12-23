import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import {
  RedeemedTodayOptions,
  readRedeemedTodayOptions,
} from '../redeemed-today-options';

/** Which offers people take. */
@Component({
  selector: 'personalization-redeemed-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (promotions.hasValue()) {
      @if (!promotions.value().items.length) {
        <ds-empty-state [heading]="'Nothing was redeemed' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Offer"
          valueLabel="Redeemed"
          [parts]="entries()"
          [format]="format()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class RedeemedTodayWidget {
  private readonly widget = injectWidget<RedeemedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PersonalOffersStore);
  protected readonly options = readRedeemedTodayOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.promotions.hasValue()
      ? (this.promotions.value()?.items ?? [])
      : []) {
      const key = String(one.name ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.used ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
