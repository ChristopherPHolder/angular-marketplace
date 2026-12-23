import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';

import { AuctionSaleLabel } from '../auction-sale-label/auction-sale-label';
import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** One auction on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-auction-sale-print-sheet',
  imports: [
    AuctionSaleLabel,
    AuctionSaleTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './auction-sale-print-sheet.html',
  styleUrl: './auction-sale-print-sheet.scss',
})
export class AuctionSalePrintSheet {
  readonly auctionSale = input.required<AuctionSale>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
