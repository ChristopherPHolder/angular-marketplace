import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { TeamListRecord } from '../team-list-record';

/** Beside each other, going on to the side. */
@Component({
  selector: 'product-team-list-carousel',
  imports: [NumberPipe],
  template: `<ul>
    @for (row of rows(); track $index) {
      <li>
        <strong>{{ row.who }}</strong>
        <span>{{ row.role }}</span>
        <span>{{ row.since | number }}</span>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      gap: var(--space);
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    span {
      color: var(--color-text-muted);
    }
    ul {
      grid-auto-flow: column;
      grid-auto-columns: min(75%, 16rem);
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-block-end: calc(var(--space) * 2);
    }
    li {
      scroll-snap-align: start;
    }
  `,
})
export class TeamListCarousel {
  readonly rows = input.required<readonly TeamListRecord[]>();
}
