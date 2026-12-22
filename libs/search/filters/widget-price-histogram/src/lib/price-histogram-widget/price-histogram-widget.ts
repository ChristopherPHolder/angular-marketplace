import { Component, computed, inject, linkedSignal } from '@angular/core';
import { RangeFilter, isFilterSet } from '@marketplace/core/catalog/util';
import { Histogram } from '@marketplace/core/charts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  NumberRange,
  RangeSlider,
} from '@marketplace/design-system/range-slider';
import { Money, formatMoney } from '@marketplace/toolkit/money';
import {
  PriceHistogramOptions,
  readPriceHistogramOptions,
} from '../price-histogram-options';
import { PriceHistogramSkeleton } from '../price-histogram-skeleton/price-histogram-skeleton';

/**
 * How the prices of what was found are spread, and which of them somebody
 * wants to see.
 */
@Component({
  selector: 'search-price-histogram-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Histogram,
    PriceHistogramSkeleton,
    RangeSlider,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  template: `@if (!search.error() && search.result()) {
      @if (prices().length < 2 && !isNarrowed()) {
        <ds-empty-state
          [heading]="'There is only one price here' | text"
          [level]="3"
        />
      } @else {
        <h3>{{ options.title | text }}</h3>
        <core-histogram
          [label]="'How the prices are spread' | text"
          [values]="prices()"
          [bins]="12"
        />
        <ds-range-slider
          [value]="range()"
          (valueChange)="draft.set($event)"
          (committed)="narrow($event)"
          [lowest]="lowest()"
          [highest]="highest()"
          [label]="'Price' | text"
          [fromLabel]="'Lowest price' | text"
          [toLabel]="'Highest price' | text"
          showValues
          [format]="money()"
        />
      }
    } @else if (search.error()) {
      <core-error-message
        message="We couldn’t search just now"
        (retry)="search.reload()"
      />
    } @else {
      <search-price-histogram-skeleton />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h3 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1rem / 1.3 var(--font-heading);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((!search.error() && search.result() && prices().length < 2 && !isNarrowed()))`,
  },
})
export class PriceHistogramWidget {
  private readonly widget = injectWidget<PriceHistogramOptions>();
  protected readonly options = readPriceHistogramOptions(this.widget.options);
  protected readonly search = injectSearch<{ readonly price: Money }>();
  protected readonly prices = computed(() =>
    (this.search.result()?.items ?? [])
      .map(({ price }) => price.amount)
      .sort((one, other) => one - other),
  );
  protected readonly chosen = computed((): RangeFilter => {
    const { price } = this.search.query().filters;
    return typeof price === 'object' && !Array.isArray(price)
      ? (price as RangeFilter)
      : {};
  });
  protected readonly isNarrowed = computed(() => isFilterSet(this.chosen()));
  protected readonly lowest = computed(() =>
    Math.floor(Math.min(this.chosen().min ?? Infinity, this.prices()[0] ?? 0)),
  );
  protected readonly highest = computed(() =>
    Math.ceil(Math.max(this.chosen().max ?? 0, this.prices().at(-1) ?? 0)),
  );

  protected narrow({ from, to }: NumberRange): void {
    // Whoever leaves an end where it is doesn’t want to leave anything out there.
    const price = {
      ...(from > this.lowest() && { min: from }),
      ...(to < this.highest() && { max: to }),
    };
    void this.search.filter({ ...this.search.query().filters, price });
  }
  private readonly market = inject(MarketStore);
  /** What somebody drags at the moment. */
  protected readonly draft = linkedSignal<NumberRange | undefined>(() => {
    this.chosen();
    return undefined;
  });
  protected readonly range = computed(
    (): NumberRange =>
      this.draft() ?? {
        from: this.chosen().min ?? this.lowest(),
        to: this.chosen().max ?? this.highest(),
      },
  );
  protected readonly money = computed(() => {
    const { language, currency } = this.market.configuration();
    return (amount: number) => formatMoney({ amount, currency }, language);
  });
}
