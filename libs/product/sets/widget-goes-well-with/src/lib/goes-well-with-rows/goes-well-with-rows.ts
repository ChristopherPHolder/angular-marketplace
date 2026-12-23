import { Component, input } from '@angular/core';
import { GoesWellWithRecord } from '../goes-well-with-record';

/** One below the other. */
@Component({
  selector: 'product-goes-well-with-rows',
  template: `<ul>
    @for (row of rows(); track $index) {
      <li>
        <strong>{{ row.what }}</strong>
        <span>{{ row.why }}</span>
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
  `,
})
export class GoesWellWithRows {
  readonly rows = input.required<readonly GoesWellWithRecord[]>();
}
