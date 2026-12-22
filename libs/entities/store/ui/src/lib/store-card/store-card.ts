import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreHighlight } from '../store-highlight/store-highlight';
import { StoreLabel } from '../store-label/store-label';
import { StoreTitlePipe } from '../store-title-pipe';

/** Store for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-store-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    StoreHighlight,
    StoreLabel,
    StoreTitlePipe,
    TextPipe,
  ],
  templateUrl: './store-card.html',
  styleUrl: './store-card.scss',
})
export class StoreCard {
  readonly store = input.required<Store>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
