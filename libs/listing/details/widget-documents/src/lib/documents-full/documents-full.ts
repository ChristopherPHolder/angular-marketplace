import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { DocumentsRecord } from '../documents-record';

/** The first one large, because it says the most, and the others below it. */
@Component({
  selector: 'listing-documents-full',
  imports: [NumberPipe],
  template: `<ol>
    @for (row of rows(); track $index) {
      <li [class.first]="$first">
        <strong>{{ row.name }}</strong>
        <p>
          <span>{{ row.says }}</span>
          <span>{{ row.pages | number }}</span>
        </p>
      </li>
    }
  </ol>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 1) calc(var(--space) * 5);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    .first {
      display: block;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .first strong {
      font: 600 1.25rem var(--font-heading);
    }
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class DocumentsFull {
  readonly rows = input.required<readonly DocumentsRecord[]>();
}
