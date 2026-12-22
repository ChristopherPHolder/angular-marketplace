import { Component, input } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard } from '@marketplace/entities/listing/ui';

/** The listings beside each other, as many as fit. */
@Component({
  selector: 'search-wanted-ads-page-cards',
  imports: [ListingCard],
  template: `<ul>
    @for (listing of items(); track listing.id) {
      <li>
        <entity-listing-card
          [listing]="listing"
          [link]="'search/wanted/wanted-ad/' + listing.id"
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
export class WantedAdsPageCards {
  readonly items = input.required<readonly Listing[]>();
}
