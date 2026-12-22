import { Component, input } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingComparisonCard } from '@marketplace/entities/listing/ui';

/** What matters about each, in columns next to each other. */
@Component({
  selector: 'discovery-similar-listings-comparison',
  imports: [ListingComparisonCard],
  template: `<div class="columns">
    @for (item of listings(); track item.id) {
      <entity-listing-comparison-card
        [listing]="item"
        [link]="'listing/details/' + item.id"
      />
    }
  </div>`,
  styles: `
    .columns {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(13rem, 1fr);
      gap: calc(var(--space) * 4);
      overflow-x: auto;
    }
  `,
})
export class SimilarListingsComparison {
  readonly listings = input.required<readonly Listing[]>();
}
