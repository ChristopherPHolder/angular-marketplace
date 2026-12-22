import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-collection-tile',
  imports: [CardLink, Image, MarketLink, NumberPipe],
  templateUrl: './collection-tile.html',
  styleUrl: './collection-tile.scss',
})
export class CollectionTile {
  readonly collection = input.required<Collection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => collectionTitle(this.collection()));
}
