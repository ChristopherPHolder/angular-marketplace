import { Component, booleanAttribute, input } from '@angular/core';
import { Spot } from '@marketplace/core/charts/util';

/** The exact numbers of what is pointed at. */
@Component({
  selector: 'core-chart-tooltip',
  template: `
    @if (spot().title; as title) {
      <strong>{{ title }}</strong>
    }
    @for (entry of spot().entries; track $index) {
      <p>
        @if (entry.color; as color) {
          <i [style.background]="color"></i>
        }
        @if (entry.name; as name) {
          <span>{{ name }}</span>
        }
        <b>{{ entry.value }}</b>
      </p>
    }
  `,
  // The table says the same to a screen reader.
  host: { 'aria-hidden': 'true', '[class.at-end]': 'isAtEnd()' },
  styleUrl: './tooltip.scss',
})
export class ChartTooltip {
  readonly spot = input.required<Spot>();
  /** Opens to the left, where there is room. */
  readonly isAtEnd = input(false, { transform: booleanAttribute });
}
