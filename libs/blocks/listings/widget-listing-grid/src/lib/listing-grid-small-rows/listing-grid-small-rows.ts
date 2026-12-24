import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingPricePipe,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { ListingGridOptions } from '../listing-grid-options';

/** A small picture, the name and the price below each other. Where there is little room, such as in a footer. */
@Component({
  selector: 'blocks-listing-grid-small-rows',
  imports: [ListingPricePipe, ListingTitlePipe, MarketLink, TextPipe],
  template: `@if (options().title; as title) {
      <h2>{{ title | text }}</h2>
    }
    <ul>
      @for (listing of listings(); track listing.id) {
        <li>
          <a [coreMarketLink]="'listing/details/' + listing.id">
            @if (listing.pictures[0]; as picture) {
              <img alt="" loading="lazy" [src]="picture.src" />
            }
            <span>
              {{ listing | listingTitle }}
              <strong>{{ listing | listingPrice }}</strong>
            </span>
          </a>
        </li>
      }
    </ul>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 700 1.125rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: flex;
      gap: calc(var(--space) * 3);
      align-items: center;
      color: inherit;
      text-decoration: none;
      overflow-wrap: anywhere;
    }
    a:hover {
      text-decoration: underline;
    }
    img {
      flex: none;
      inline-size: 4.5rem;
      aspect-ratio: 3 / 2;
      border-radius: calc(var(--radius) / 2);
      object-fit: cover;
    }
    strong {
      display: block;
    }
  `,
})
export class ListingGridSmallRows {
  readonly options = input.required<ListingGridOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
