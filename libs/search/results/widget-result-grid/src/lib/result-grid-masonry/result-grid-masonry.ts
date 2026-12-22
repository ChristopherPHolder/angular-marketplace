import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** Columns without gaps, for pictures of every shape. */
@Component({
  selector: 'search-result-grid-masonry',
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
      display: block;
      columns: 14rem;
      column-gap: calc(var(--space) * 4);
    }
    li {
      break-inside: avoid;
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class ResultGridMasonry {
  readonly listings = input.required<readonly Listing[]>();
}
