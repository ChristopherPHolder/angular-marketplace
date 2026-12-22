import { Component, computed, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

/** The lowest, the highest and the last one in words. */
@Component({
  selector: 'listing-price-history-figures',
  imports: [MoneyPipe, TextPipe],
  template: `<dl>
    @for (figure of figures(); track figure.name) {
      <div>
        <dt>{{ figure.name | text }}</dt>
        <dd>
          {{ { amount: figure.point.value, currency: currency() } | money }}
        </dd>
        <small>{{ figure.point.label }}</small>
      </div>
    }
  </dl>`,
  styles: `
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
    }
    div {
      display: grid;
    }
    dt,
    small {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    dd {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class PriceHistoryFigures {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();

  protected readonly figures = computed(() => {
    const byValue = [...this.points()].sort(
      (one, other) => one.value - other.value,
    );
    return [
      { name: 'Lowest', point: byValue[0] },
      { name: 'Highest', point: byValue[byValue.length - 1] },
      { name: 'Last', point: this.points()[this.points().length - 1] },
    ];
  });
}
