import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';

/** One below the other, with a picture. */
@Component({
  selector: 'search-result-list-rows',
  imports: [ListingHorizontalCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="'What we found' | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-horizontal-card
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
      gap: 0;
    }
    li {
      padding-block: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class ResultListRows {
  readonly listings = input.required<readonly Listing[]>();
}
