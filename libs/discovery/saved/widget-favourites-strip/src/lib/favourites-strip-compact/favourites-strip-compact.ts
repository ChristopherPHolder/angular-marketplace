import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { FavouritesStripOptions } from '../favourites-strip-options';

/** Many in little space. */
@Component({
  selector: 'discovery-favourites-strip-compact',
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
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class FavouritesStripCompact {
  readonly options = input.required<FavouritesStripOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
