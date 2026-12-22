import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  COLLECTION_STATUSES,
  Collection,
  collectionOption,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CollectionHighlight } from '../collection-highlight/collection-highlight';

/** Collection for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-collection-card',
  imports: [
    Badge,
    Card,
    CardLink,
    CollectionHighlight,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './collection-card.html',
  styleUrl: './collection-card.scss',
})
export class CollectionCard {
  readonly collection = input.required<Collection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => collectionTitle(this.collection()));
  protected readonly status = computed(() =>
    collectionOption(COLLECTION_STATUSES, this.collection().status),
  );
}
