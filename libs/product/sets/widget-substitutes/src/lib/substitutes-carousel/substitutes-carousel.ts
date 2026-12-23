import { Component, input } from '@angular/core';
import { AmountPipe } from '@marketplace/core/localization/ui';
import { SubstitutesRecord } from '../substitutes-record';

/** Beside each other, going on to the side. */
@Component({
  selector: 'product-substitutes-carousel',
  imports: [AmountPipe],
  template: `<ul>
    @for (row of rows(); track $index) {
      <li>
        <strong>{{ row.what }}</strong>
        <span>{{ row.differs }}</span>
        <span>{{ row.price | amount: 'money' }}</span>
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
export class SubstitutesCarousel {
  readonly rows = input.required<readonly SubstitutesRecord[]>();
}
