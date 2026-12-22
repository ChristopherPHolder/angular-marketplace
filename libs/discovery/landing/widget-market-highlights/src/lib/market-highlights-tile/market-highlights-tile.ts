import { Component, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

/** A coloured tile for each. */
@Component({
  selector: 'discovery-market-highlights-tile',
  imports: [NumberPipe, TextPipe],
  template: `<ul>
    @for (figure of figures(); track figure.label) {
      <li>
        <strong>{{ figure.value | number }}</strong> {{ figure.label | text }}
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      padding: calc(var(--space) * 5);
      border-radius: var(--radius);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    strong {
      font: 700 2.25rem / 1.1 var(--font-heading);
    }
  `,
})
export class MarketHighlightsTile {
  readonly figures = input.required<readonly ChartSlice[]>();
}
