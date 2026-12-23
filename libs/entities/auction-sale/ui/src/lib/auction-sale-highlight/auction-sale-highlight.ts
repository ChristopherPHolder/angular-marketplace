import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

/** What people look for in an auction. Every larger view has it in it. */
@Component({
  selector: 'entity-auction-sale-highlight',
  imports: [TextPipe],
  templateUrl: './auction-sale-highlight.html',
  styleUrl: './auction-sale-highlight.scss',
})
export class AuctionSaleHighlight {
  readonly auctionSale = input.required<AuctionSale>();
}
