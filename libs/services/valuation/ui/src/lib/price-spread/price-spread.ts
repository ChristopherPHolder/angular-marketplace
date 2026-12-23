import { Component, computed, input } from '@angular/core';
import { Histogram } from '@marketplace/core/charts/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { ValueRange } from '@marketplace/services/valuation/util';

/**
 * Where a price stands among those of similar things: how often each of them
 * occurs, the half in the middle, and the price we would ask for.
 */
@Component({
  selector: 'services-price-spread',
  imports: [AmountPipe, Histogram, TextPipe],
  template: `
    <core-histogram [values]="prices()" [bins]="12" [label]="'Prices' | text" />
    <div class="line" aria-hidden="true">
      <span
        class="half"
        [style.inset-inline-start.%]="places().low"
        [style.inline-size.%]="places().high - places().low"
      ></span>
      <span class="ask" [style.inset-inline-start.%]="places().ask"></span>
    </div>
    <dl>
      <div>
        <dt>{{ 'A quarter costs less than' | text }}</dt>
        <dd>{{ range().low | amount: 'money' }}</dd>
      </div>
      <div>
        <dt>{{ 'In the middle' | text }}</dt>
        <dd>{{ range().middle | amount: 'money' }}</dd>
      </div>
      <div>
        <dt>{{ 'A quarter costs more than' | text }}</dt>
        <dd>{{ range().high | amount: 'money' }}</dd>
      </div>
    </dl>
  `,
  styleUrl: './price-spread.scss',
})
export class PriceSpread {
  readonly prices = input.required<readonly number[]>();
  readonly range = input.required<ValueRange>();
  /** What we would ask for. */
  readonly ask = input.required<number>();

  /** In percent of the way from the cheapest to the most expensive one. */
  protected readonly places = computed(() => {
    const least = Math.min(...this.prices(), this.ask());
    const width = Math.max(...this.prices(), this.ask()) - least || 1;
    const placeOf = (price: number) => ((price - least) / width) * 100;
    return {
      low: placeOf(this.range().low),
      high: placeOf(this.range().high),
      ask: placeOf(this.ask()),
    };
  });
}
