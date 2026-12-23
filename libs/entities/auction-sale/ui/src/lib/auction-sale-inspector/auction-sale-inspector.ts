import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

import { AuctionSaleDetailPanel } from '../auction-sale-detail-panel/auction-sale-detail-panel';
import { AuctionSalePrintSheet } from '../auction-sale-print-sheet/auction-sale-print-sheet';
import { AuctionSaleQuickEdit } from '../auction-sale-quick-edit/auction-sale-quick-edit';
import { AuctionSaleActivity } from '../auction-sale-activity/auction-sale-activity';
import { AuctionSaleFlow } from '../auction-sale-flow/auction-sale-flow';

/** More ways to look at one auction. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-auction-sale-inspector',
  imports: [
    AuctionSaleActivity,
    AuctionSaleDetailPanel,
    AuctionSaleFlow,
    AuctionSalePrintSheet,
    AuctionSaleQuickEdit,
    TextPipe,
  ],
  templateUrl: './auction-sale-inspector.html',
  styleUrl: './auction-sale-inspector.scss',
})
export class AuctionSaleInspector {
  readonly auctionSale = input.required<AuctionSale>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<AuctionSale>>();

  protected readonly way = signal('');
}
