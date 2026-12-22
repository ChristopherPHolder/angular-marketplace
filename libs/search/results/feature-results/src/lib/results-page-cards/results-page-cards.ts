import { Component, input } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** The listings beside each other, as many as fit. */
@Component({
  selector: 'search-results-page-cards',
  imports: [ListingMinimalCard],
  template: `<ul>
    @for (listing of items(); track listing.id) {
      <li>
        <entity-listing-minimal-card
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 6);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(50% - var(--space) * 1.5), 13rem), 1fr)
      );
      gap: calc(var(--space) * 6) calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ResultsPageCards {
  readonly items = input.required<readonly Listing[]>();
}
