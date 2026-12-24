import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingButtons,
  ListingCard,
  ListingCollection,
  ListingMinimalCard,
} from '@marketplace/entities/listing/ui';
import { ListingGridOptions } from '../listing-grid-options';

/** Cards of one size, in rows that are full. */
@Component({
  selector: 'blocks-listing-grid-even',
  imports: [
    BlockHeading,
    Link,
    ListingButtons,
    ListingCard,
    ListingCollection,
    ListingMinimalCard,
    MarketLink,
    TextPipe,
  ],
  template: `@if (options().title || options().link) {
      <div class="top">
        <blocks-block-heading [heading]="options().title" />
        @if (options().link) {
          <a dsLink [coreMarketLink]="options().link">{{ 'See all' | text }}</a>
        }
      </div>
    }
    @if (options().card === 'with-chips') {
      <entity-listing-collection
        card="chips"
        link="listing/details"
        buttons
        even
        quickView
        [columns]="options().columns"
        [label]="options().title || 'Listings' | text"
        [listings]="listings()"
      />
    } @else {
      <ul class="items">
        @for (one of listings(); track one.id) {
          <li>
            @let path = 'listing/details/' + one.id;
            @if (options().card === 'with-facts') {
              <entity-listing-card [listing]="one" [link]="path">
                <entity-listing-buttons slot="actions" [listing]="one" />
              </entity-listing-card>
            } @else {
              <entity-listing-minimal-card [listing]="one" [link]="path" />
            }
          </li>
        }
      </ul>
    }`,
  styleUrl: './listing-grid-even.scss',
})
export class ListingGridEven {
  readonly options = input.required<ListingGridOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
