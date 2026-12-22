import { Component, input } from '@angular/core';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionCard } from '@marketplace/entities/collection/ui';

/** The collections beside each other, as many as fit. */
@Component({
  selector: 'discovery-collection-index-page-cards',
  imports: [CollectionCard],
  template: `<ul>
    @for (collection of items(); track collection.id) {
      <li>
        <entity-collection-card
          [collection]="collection"
          [link]="'discovery/collections/collection/' + collection.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class CollectionIndexPageCards {
  readonly items = input.required<readonly Collection[]>();
}
