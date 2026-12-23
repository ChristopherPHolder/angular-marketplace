import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import {
  SurchargesOptions,
  readSurchargesOptions,
} from '../surcharges-options';

/** What the groups are called. */
const SURCHARGES_GROUPS: Readonly<Record<string, string>> = {
  local: 'Local',
  national: 'National',
  abroad: 'Abroad',
};

/** What a kilo adds, by zone. */
@Component({
  selector: 'shipping-desk-surcharges-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (rateCards.hasValue()) {
      @if (!rateCards.value().items.length) {
        <ds-empty-state [heading]="'No surcharges' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Zone"
          valueLabel="Per kilo"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (rateCards.error()) {
      <core-error-message
        message="We couldn’t load the rate cards"
        (retry)="rateCards.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rateCards.hasValue() && !rateCards.value().items.length))`,
  },
})
export class SurchargesWidget {
  private readonly widget = injectWidget<SurchargesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RateCardsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readSurchargesOptions(this.widget.options);
  protected readonly rateCards = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly format = computed(() => ({
    style: 'currency' as const,
    currency: this.currency(),
    maximumFractionDigits: 0,
  }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.rateCards.hasValue()
      ? (this.rateCards.value()?.items ?? [])
      : []) {
      const key = String(one.zone ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.perKilo?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SURCHARGES_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
