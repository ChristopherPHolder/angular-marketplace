import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingDetailedCard } from '@marketplace/entities/listing/ui';

/** Everything that matters, without opening one. */
@Component({
  selector: 'search-result-list-detailed-rows',
  imports: [ListingDetailedCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="'What we found' | text">
    @for (item of listings(); track item.id) {
      <li>
        <entity-listing-detailed-card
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
      gap: calc(var(--space) * 6);
    }
    li {
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
  `,
})
export class ResultListDetailedRows {
  readonly listings = input.required<readonly Listing[]>();
}
