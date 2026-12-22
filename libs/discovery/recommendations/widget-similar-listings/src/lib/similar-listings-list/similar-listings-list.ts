import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { SimilarListingsOptions } from '../similar-listings-options';

/** A short list to read from top to bottom. */
@Component({
  selector: 'discovery-similar-listings-list',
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
      gap: calc(var(--space) * 3);
    }
  `,
})
export class SimilarListingsList {
  readonly options = input.required<SimilarListingsOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
