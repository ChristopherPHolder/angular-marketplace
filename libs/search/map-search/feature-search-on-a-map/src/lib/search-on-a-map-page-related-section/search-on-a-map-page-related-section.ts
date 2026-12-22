import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';

/** The same as a list, for people who read rather than point. */
@Component({
  selector: 'search-search-on-a-map-page-related-section',
  imports: [EmptyState, ListingRow, TextPipe],
  template: `<ul>
    @for (listing of listings(); track listing.id) {
      <li
        [class.selected]="listing.id === selected()"
        (mouseenter)="chosen.emit(listing.id)"
        (focusin)="chosen.emit(listing.id)"
      >
        <entity-listing-row
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
        />
      </li>
    } @empty {
      <li>
        <ds-empty-state icon="map" [heading]="'Nothing here' | text"
          ><p>
            {{ 'Move the map, or zoom out a little.' | text }}
          </p></ds-empty-state
        >
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 3);
      max-block-size: min(70vh, 40rem);
      margin: 0;
      padding: 0;
      overflow-y: auto;
      list-style: none;
    }
    .selected {
      border-radius: var(--radius);
      outline: 2px solid var(--color-primary);
      outline-offset: -2px;
    }
  `,
})
export class SearchOnAMapPageRelatedSection {
  readonly listings = input.required<readonly Listing[]>();
  readonly selected = input<string>();
  readonly chosen = output<string>();
}
