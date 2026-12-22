import { Component, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

/** All of them in one sentence. */
@Component({
  selector: 'discovery-market-highlights-compact',
  imports: [NumberPipe, TextPipe],
  template: `<p>
    @for (figure of figures(); track figure.label) {
      <span
        ><strong>{{ figure.value | number }}</strong>
        {{ figure.label | text }}</span
      >
    }
  </p>`,
  styles: `
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      color: var(--color-text);
    }
    span:not(:last-child)::after {
      content: ' · ';
    }
  `,
})
export class MarketHighlightsCompact {
  readonly figures = input.required<readonly ChartSlice[]>();
}
