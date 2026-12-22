import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';

/** What was put aside. Not there when nothing was. */
@Component({
  selector: 'purchase-bag-page-related-section',
  imports: [Button, ListingRow, TextPipe],
  template: `@if (listings().length) {
    <h2>{{ 'Kept for later' | text }}</h2>
    <ul>
      @for (listing of listings(); track listing.id) {
        <li>
          <entity-listing-row
            [listing]="listing"
            [link]="'listing/details/' + listing.id"
          >
            <button
              slot="actions"
              type="button"
              dsButton
              variant="secondary"
              size="small"
              (click)="back.emit(listing.id)"
            >
              {{ 'Back into the bag' | text }}
            </button>
          </entity-listing-row>
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: calc(var(--space) * 10) 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.375rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class BagPageRelatedSection {
  readonly listings = input.required<readonly Listing[]>();
  readonly back = output<string>();
}
