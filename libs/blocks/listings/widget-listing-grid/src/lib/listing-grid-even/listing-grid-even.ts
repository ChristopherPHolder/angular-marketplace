import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingButtons,
  ListingCard,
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
    ListingMinimalCard,
    MarketLink,
    TextPipe,
  ],
  template: `<div class="top">
      <blocks-block-heading [heading]="options().title" />
      @if (options().link) {
        <a dsLink [coreMarketLink]="options().link">{{ 'See all' | text }}</a>
      }
    </div>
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
    </ul>`,
  styleUrl: './listing-grid-even.scss',
})
export class ListingGridEven {
  readonly options = input.required<ListingGridOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
