import { Component, input } from '@angular/core';
import { LegendEntry } from '@marketplace/core/charts/util';

/** Which color is what. */
@Component({
  selector: 'core-chart-legend',
  template: `
    <!-- The table has the names already. -->
    <ul aria-hidden="true">
      @for (entry of entries(); track $index) {
        <li><i [style.background]="entry.color"></i>{{ entry.name }}</li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }

    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space, 4px) calc(var(--space, 4px) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
      color: var(--color-text);
    }

    li {
      display: flex;
      align-items: center;
      gap: calc(var(--space, 4px) * 2);
    }

    i {
      inline-size: 10px;
      block-size: 10px;
      border-radius: 3px;
    }
  `,
})
export class ChartLegend {
  readonly entries = input.required<readonly LegendEntry[]>();
}
