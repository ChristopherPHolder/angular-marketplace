import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionRow } from '@marketplace/entities/collection/ui';
import { CollectionGridOptions } from '../collection-grid-options';

/** One below the other, with a picture. */
@Component({
  selector: 'discovery-collection-grid-rows',
  imports: [CollectionRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of collections(); track item.id) {
      <li>
        <entity-collection-row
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
      gap: 0;
    }
    li {
      padding-block: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class CollectionGridRows {
  readonly options = input.required<CollectionGridOptions>();
  readonly collections = input.required<readonly Collection[]>();
}
