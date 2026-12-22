import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** A few other listings. Not there when this is the only one. */
@Component({
  selector: 'listing-condition-report-page-related',
  imports: [ListingMinimalCard, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More listings' | text }}</h2>
    <ul>
      @for (listing of items(); track listing.id) {
        <li>
          <entity-listing-minimal-card
            [listing]="listing"
            [link]="'listing/condition/' + listing.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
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
    @container (width >= 48rem) {
      ul {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class ConditionReportPageRelated {
  readonly items = input.required<readonly Listing[]>();
}
