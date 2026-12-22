import { Component, computed, input } from '@angular/core';
import { Sparkline } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

/** The last number, with a small line beside it. */
@Component({
  selector: 'discovery-price-index-compact',
  imports: [MoneyPipe, Sparkline, TextPipe],
  template: `<div class="line">
    <strong>{{
      { amount: last().value, currency: currency() } | money
    }}</strong>
    <core-sparkline
      [label]="'Usual price' | text"
      [height]="48"
      [values]="values()"
    />
    <small>{{ last().label }}</small>
  </div>`,
  styles: `
    .line {
      display: grid;
      grid-template-columns: auto minmax(4rem, 14rem);
      align-items: center;
      column-gap: calc(var(--space) * 4);
    }
    strong {
      font: 600 1.5rem var(--font-heading);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class PriceIndexCompact {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();

  protected readonly values = computed(() =>
    this.points().map(({ value }) => value),
  );
  protected readonly last = computed(
    () => this.points()[this.points().length - 1],
  );
}
