import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard } from '@marketplace/entities/listing/ui';

/** Everything that was saved, with the newest first. */
@Component({
  selector: 'discovery-favourites-page-cards',
  imports: [Button, Icon, ListingCard, TextPipe],
  template: `<ul>
    @for (listing of items(); track listing.id) {
      <li>
        <entity-listing-card
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
        >
          <button
            slot="actions"
            type="button"
            dsButton
            size="small"
            variant="ghost"
            (click)="letGo.emit(listing.id)"
          >
            <ds-icon name="heart" [filled]="true" [size]="16" />
            {{ 'Let go' | text }}
          </button>
        </entity-listing-card>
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
export class FavouritesPageCards {
  readonly items = input.required<readonly Listing[]>();
  readonly letGo = output<string>();
}
