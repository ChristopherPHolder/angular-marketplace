import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

/** What people look for in an auction. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-auction-sale-highlight',
  imports: [TextPipe],
  templateUrl: './auction-sale-highlight.html',
})
export class AuctionSaleHighlight {
  readonly auctionSale = input.required<AuctionSale>();
}
