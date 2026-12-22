import { Component, input } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard } from '@marketplace/entities/listing/ui';

/** The listings beside each other, as many as fit. */
@Component({
  selector: 'listing-listing-history-page-cards',
  imports: [ListingCard],
  template: `<ul>
    @for (listing of items(); track listing.id) {
      <li>
        <entity-listing-card
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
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
export class ListingHistoryPageCards {
  readonly items = input.required<readonly Listing[]>();
}
