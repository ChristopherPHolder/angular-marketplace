import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionTile } from '@marketplace/entities/collection/ui';
import { CollectionGridOptions } from '../collection-grid-options';

/** Tall covers, like books on a shelf. */
@Component({
  selector: 'discovery-collection-grid-covers',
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
  styleUrl: './collection-grid-covers.scss',
})
export class CollectionGridCovers {
  readonly options = input.required<CollectionGridOptions>();
  readonly collections = input.required<readonly Collection[]>();
}
