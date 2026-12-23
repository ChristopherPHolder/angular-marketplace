import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemHighlight } from '../stock-item-highlight/stock-item-highlight';
import { StockItemLabel } from '../stock-item-label/stock-item-label';
import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Stock item for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-stock-item-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    StockItemHighlight,
    StockItemLabel,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-card.html',
  styleUrl: './stock-item-card.scss',
})
export class StockItemCard {
  readonly stockItem = input.required<StockItem>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
