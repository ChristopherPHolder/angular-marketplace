import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard } from '@marketplace/entities/listing/ui';

/** Few at once, with room for their pictures. */
@Component({
  selector: 'search-result-grid-large-tiles',
  imports: [ListingCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="'What we found' | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-card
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
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
    }
    .items {
      gap: calc(var(--space) * 8);
    }
  `,
})
export class ResultGridLargeTiles {
  readonly listings = input.required<readonly Listing[]>();
}
