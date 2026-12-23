import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemLabel } from '../stock-item-label/stock-item-label';
import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-stock-item-row',
  imports: [
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    StockItemLabel,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-row.html',
  styleUrl: './stock-item-row.scss',
})
export class StockItemRow {
  readonly stockItem = input.required<StockItem>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
