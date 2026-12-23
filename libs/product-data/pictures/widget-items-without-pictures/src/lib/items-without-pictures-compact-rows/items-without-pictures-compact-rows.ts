import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Item } from '@marketplace/entities/item/model';
import { ItemRow } from '@marketplace/entities/item/ui';
import { ItemsWithoutPicturesOptions } from '../items-without-pictures-options';

/** Many in little space. */
@Component({
  selector: 'product-data-items-without-pictures-compact-rows',
  imports: [ItemRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of items(); track item.id) {
      <li><entity-item-row [item]="item" /></li>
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
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class ItemsWithoutPicturesCompactRows {
  readonly options = input.required<ItemsWithoutPicturesOptions>();
  readonly items = input.required<readonly Item[]>();
}
