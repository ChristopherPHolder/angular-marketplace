import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Item } from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemLabel } from '../item-label/item-label';
import { ItemTitlePipe } from '../item-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-item-row',
  imports: [
    CardLink,
    Image,
    ItemLabel,
    ItemTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './item-row.html',
  styleUrl: './item-row.scss',
})
export class ItemRow {
  readonly item = input.required<Item>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
