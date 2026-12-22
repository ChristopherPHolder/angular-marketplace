import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Collection } from '@marketplace/entities/collection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CollectionHighlight } from '../collection-highlight/collection-highlight';
import { CollectionLabel } from '../collection-label/collection-label';
import { CollectionTitlePipe } from '../collection-title-pipe';

/** Collection for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-collection-card',
  imports: [
    Card,
    CardLink,
    CollectionHighlight,
    CollectionLabel,
    CollectionTitlePipe,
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
}
