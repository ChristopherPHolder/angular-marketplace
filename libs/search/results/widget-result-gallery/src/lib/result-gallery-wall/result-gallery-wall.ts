import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingOverlayCard } from '@marketplace/entities/listing/ui';

/** Close together, wall to wall. */
@Component({
  selector: 'search-result-gallery-wall',
  imports: [ListingOverlayCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="'What we found' | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-overlay-card
          [listing]="item"
          [link]="'listing/details/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(50% - var(--space) * 2), 12rem), 1fr)
      );
      gap: 1px;
      background: var(--color-border);
      border: 1px solid var(--color-border);
    }
    li {
      padding: calc(var(--space) * 4);
      background: var(--color-background);
    }
  `,
})
export class ResultGalleryWall {
  readonly listings = input.required<readonly Listing[]>();
}
