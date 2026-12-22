import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { MoreFromThisSellerOptions } from '../more-from-this-seller-options';

/** One below the other, with a picture. */
@Component({
  selector: 'listing-more-from-this-seller-rows',
  imports: [ListingRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-row
          [listing]="item"
          [link]="'listing/details/' + item.id"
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
export class MoreFromThisSellerRows {
  readonly options = input.required<MoreFromThisSellerOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
