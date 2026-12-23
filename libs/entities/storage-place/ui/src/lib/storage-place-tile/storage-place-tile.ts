import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StoragePlace } from '@marketplace/entities/storage-place/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-storage-place-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, StoragePlaceTitlePipe],
  templateUrl: './storage-place-tile.html',
  styleUrl: './storage-place-tile.scss',
})
export class StoragePlaceTile {
  readonly storagePlace = input.required<StoragePlace>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
