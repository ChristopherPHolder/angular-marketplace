import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** Everything that was saved, with the newest first. */
@Component({
  selector: 'discovery-favourites-page-cards',
  imports: [Button, Icon, ListingMinimalCard, TextPipe],
  template: `<ul>
    @for (listing of items(); track listing.id) {
      <li>
        <entity-listing-minimal-card
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
        />
        <button
          type="button"
          dsButton
          size="small"
          variant="ghost"
          (click)="letGo.emit(listing.id)"
        >
          <ds-icon name="heart" [filled]="true" [size]="16" />
          {{ 'Let go' | text }}
        </button>
      </li>
    }
  </ul>`,
  styles: `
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
    li {
      display: grid;
      align-content: space-between;
      justify-items: start;
      gap: calc(var(--space) * 2);
    }
    li > :first-child {
      inline-size: 100%;
    }
  `,
})
export class FavouritesPageCards {
  readonly items = input.required<readonly Listing[]>();
  readonly letGo = output<string>();
}
