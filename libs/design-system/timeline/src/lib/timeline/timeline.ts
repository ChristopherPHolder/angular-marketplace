import { Component, input } from '@angular/core';

/** What happened and what is still to come, in order. */
@Component({
  selector: 'ds-timeline',
  template: '<div class="items"><ng-content select="ds-timeline-item" /></div>',
  styleUrl: './timeline.scss',
  host: {
    role: 'list',
    '[attr.aria-label]': 'label()',
    '[class]': 'orientation()',
  },
})
export class Timeline {
  readonly label = input.required<string>();
  /** Horizontal needs room: below 600px wide it is vertical anyway. */
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
}
