import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StoragePlace } from '@marketplace/entities/storage-place/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoragePlaceHighlight } from '../storage-place-highlight/storage-place-highlight';
import { StoragePlaceLabel } from '../storage-place-label/storage-place-label';
import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** Storage place for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-storage-place-card',
  imports: [
    Card,
    CardLink,
    Icon,
    MarketLink,
    StoragePlaceHighlight,
    StoragePlaceLabel,
    StoragePlaceTitlePipe,
  ],
  templateUrl: './storage-place-card.html',
  styleUrl: './storage-place-card.scss',
})
export class StoragePlaceCard {
  readonly storagePlace = input.required<StoragePlace>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
