import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreTitlePipe } from '../store-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-store-tile',
  imports: [CardLink, Image, MarketLink, NumberPipe, StoreTitlePipe],
  templateUrl: './store-tile.html',
  styleUrl: './store-tile.scss',
})
export class StoreTile {
  readonly store = input.required<Store>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
