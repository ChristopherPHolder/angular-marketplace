import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-purchase-order-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, PurchaseOrderTitlePipe],
  templateUrl: './purchase-order-tile.html',
  styleUrl: './purchase-order-tile.scss',
})
export class PurchaseOrderTile {
  readonly purchaseOrder = input.required<PurchaseOrder>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
