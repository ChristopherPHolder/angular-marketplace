import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Item } from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemHighlight } from '../item-highlight/item-highlight';
import { ItemLabel } from '../item-label/item-label';
import { ItemTitlePipe } from '../item-title-pipe';

/** Item for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-item-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    ItemHighlight,
    ItemLabel,
    ItemTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './item-card.html',
  styleUrl: './item-card.scss',
})
export class ItemCard {
  readonly item = input.required<Item>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
