import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** Many at once, for people who look at pictures first. */
@Component({
  selector: 'search-result-grid-small-tiles',
  imports: [ListingMinimalCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="'What we found' | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-minimal-card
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
        minmax(min(calc(50% - var(--space) * 2), 9rem), 1fr)
      );
    }
    .items {
      gap: calc(var(--space) * 2);
      font-size: 0.875rem;
    }
  `,
})
export class ResultGridSmallTiles {
  readonly listings = input.required<readonly Listing[]>();
}
