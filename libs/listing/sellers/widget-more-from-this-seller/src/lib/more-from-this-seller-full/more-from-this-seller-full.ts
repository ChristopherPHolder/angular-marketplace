import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { MoreFromThisSellerOptions } from '../more-from-this-seller-options';

/** Everything the same size, as many beside each other as fit. */
@Component({
  selector: 'listing-more-from-this-seller-full',
  imports: [ListingMinimalCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-minimal-card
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
      grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(50% - var(--space) * 2), 14rem), 1fr)
      );
    }
  `,
})
export class MoreFromThisSellerFull {
  readonly options = input.required<MoreFromThisSellerOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
