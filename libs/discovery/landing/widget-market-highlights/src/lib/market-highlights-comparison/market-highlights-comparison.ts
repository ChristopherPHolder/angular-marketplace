import { Component, computed, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

/** Each as long as its share, below each other. */
@Component({
  selector: 'discovery-market-highlights-comparison',
  imports: [NumberPipe, TextPipe],
  template: `<dl>
    @for (figure of figures(); track figure.label) {
      <div>
        <dt>{{ figure.label | text }}</dt>
        <dd>
          <span [style.inline-size.%]="(figure.value / most()) * 100"></span>
          {{ figure.value | number }}
        </dd>
      </div>
    }
  </dl>`,
  styles: `
    dl {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
    }
    dd {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: 0;
      font-weight: 600;
    }
    span {
      block-size: 0.75rem;
      border-radius: 99px;
      background: var(--color-primary);
    }
  `,
})
export class MarketHighlightsComparison {
  readonly figures = input.required<readonly ChartSlice[]>();

  protected readonly most = computed(() =>
    Math.max(1, ...this.figures().map(({ value }) => value)),
  );
}
