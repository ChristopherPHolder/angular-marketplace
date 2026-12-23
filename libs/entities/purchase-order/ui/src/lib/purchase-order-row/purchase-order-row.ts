import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderLabel } from '../purchase-order-label/purchase-order-label';
import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-purchase-order-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './purchase-order-row.html',
  styleUrl: './purchase-order-row.scss',
})
export class PurchaseOrderRow {
  readonly purchaseOrder = input.required<PurchaseOrder>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
