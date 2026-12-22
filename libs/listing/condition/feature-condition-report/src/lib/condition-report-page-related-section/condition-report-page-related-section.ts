import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTile } from '@marketplace/entities/listing/ui';

/** A few other listings. Not there when this is the only one. */
@Component({
  selector: 'listing-condition-report-page-related-section',
  imports: [ListingTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More listings' | text }}</h2>
    <ul>
      @for (listing of items(); track listing.id) {
        <li>
          <entity-listing-tile
            [listing]="listing"
            [link]="'listing/condition/' + listing.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ConditionReportPageRelatedSection {
  readonly items = input.required<readonly Listing[]>();
}
