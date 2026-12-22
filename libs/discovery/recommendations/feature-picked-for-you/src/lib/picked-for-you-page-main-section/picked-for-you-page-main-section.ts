import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** The newest listings. */
@Component({
  selector: 'discovery-picked-for-you-page-main-section',
  imports: [EmptyState, ListingMinimalCard, TextPipe],
  template: `<h2>{{ 'The newest' | text }}</h2>
    @if (items().length) {
      <ul>
        @for (listing of items(); track listing.id) {
          <li>
            <entity-listing-minimal-card
              [listing]="listing"
              [link]="'listing/details/' + listing.id"
            />
          </li>
        }
      </ul>
    } @else {
      <ds-empty-state
        icon="tag"
        [level]="3"
        [heading]="'Nothing here yet' | text"
      >
        <p>{{ 'What is new shows up here first.' | text }}</p>
      </ds-empty-state>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.375rem;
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
export class PickedForYouPageMainSection {
  readonly items = input.required<readonly Listing[]>();
}
