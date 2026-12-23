import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderHighlight } from '../purchase-order-highlight/purchase-order-highlight';
import { PurchaseOrderLabel } from '../purchase-order-label/purchase-order-label';
import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Purchase order for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-purchase-order-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PurchaseOrderHighlight,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './purchase-order-card.html',
  styleUrl: './purchase-order-card.scss',
})
export class PurchaseOrderCard {
  readonly purchaseOrder = input.required<PurchaseOrder>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
