import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionTitlePipe } from '@marketplace/entities/collection/ui';

/** How many collections there are, and which came last. Fits in a corner. */
@Component({
  selector: 'discovery-collections-digest',
  imports: [CollectionTitlePipe, NumberPipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'collections' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (collection of newest(); track collection.id) {
          <li>{{ collection | collectionTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class CollectionsDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Collection[]>([]);
}
