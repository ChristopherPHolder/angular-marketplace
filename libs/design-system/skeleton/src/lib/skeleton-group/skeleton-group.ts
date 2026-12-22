import { Component, input } from '@angular/core';

/** Says once that a group of skeletons is loading, however many it holds. */
@Component({
  selector: 'ds-skeleton-group',
  template: `
    <span class="label">{{ label() }}</span>
    <ng-content />
  `,
  styleUrl: './skeleton-group.scss',
  host: { role: 'status', 'aria-busy': 'true' },
})
export class SkeletonGroup {
  /** What is loading, for screen readers. */
  readonly label = input.required<string>();
}
