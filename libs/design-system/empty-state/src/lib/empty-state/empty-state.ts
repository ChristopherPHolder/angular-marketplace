import { Component, input } from '@angular/core';
import { Icon, IconName } from '@marketplace/design-system/icon';

/** What to show where there is nothing yet, and what to do about it. */
@Component({
  selector: 'ds-empty-state',
  imports: [Icon],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  readonly heading = input.required<string>();
  /** Of the heading, to fit the headings around it. */
  readonly level = input<1 | 2 | 3 | 4>(2);
  readonly icon = input<IconName>();
}
