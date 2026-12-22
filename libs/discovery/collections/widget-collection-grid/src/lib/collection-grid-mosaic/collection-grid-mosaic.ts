import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionTile } from '@marketplace/entities/collection/ui';
import { CollectionGridOptions } from '../collection-grid-options';

/** Tiles of different sizes that fill every gap. */
@Component({
  selector: 'discovery-collection-grid-mosaic',
  imports: [CollectionTile, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of collections(); track item.id) {
      <li>
        <entity-collection-tile
          [collection]="item"
          [link]="'discovery/collections/collection/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
      grid-auto-rows: 8rem;
      grid-auto-flow: dense;
      gap: calc(var(--space) * 2);
    }
    li:nth-child(5n + 1) {
      grid-column: span 2;
      grid-row: span 2;
    }
    li:nth-child(7n + 4) {
      grid-row: span 2;
    }
  `,
})
export class CollectionGridMosaic {
  readonly options = input.required<CollectionGridOptions>();
  readonly collections = input.required<readonly Collection[]>();
}
