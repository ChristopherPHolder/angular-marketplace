import { Component, input, output } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';
import { SellerCardOptions } from '../seller-card-options';

/** With a map, for sellers people visit. */
@Component({
  selector: 'listing-seller-card-with-map',
  imports: [
    Avatar,
    Button,
    DatePipe,
    Link,
    MarketLink,
    NumberPipe,
    PlaceMap,
    Rating,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-card-with-map.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem var(--font-heading);
    }
    .both {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    .words {
      display: grid;
      justify-items: start;
      align-content: start;
      gap: calc(var(--space) * 3);
    }
    core-map {
      display: block;
      min-block-size: 16rem;
    }
    dl {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 6);
      margin: 0;
    }
    dt {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
    dd {
      margin: 0;
      font-weight: 600;
    }
    a {
      font: 600 1.125rem var(--font-heading);
    }
    .rating {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class SellerCardWithMap {
  readonly options = input.required<SellerCardOptions>();
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly place = input.required<MapPlace | undefined>();
  readonly asked = output<void>();
}
