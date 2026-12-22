import { Component, booleanAttribute, input } from '@angular/core';

/** Stats next to each other, as many as fit. */
@Component({
  selector: 'ds-stat-group',
  template: '<ng-content />',
  styleUrl: './stat-group.scss',
  host: { '[class.divided]': 'divided()' },
})
export class StatGroup {
  /** One panel with lines between the stats, instead of a card for each. */
  readonly divided = input(false, { transform: booleanAttribute });
}
