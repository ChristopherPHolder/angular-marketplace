import { Component, input, signal } from '@angular/core';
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

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Everything about one auction beside a list, in groups that fold. */
@Component({
  selector: 'entity-auction-sale-detail-panel',
  imports: [AuctionSaleTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-detail-panel.html',
  styleUrl: './auction-sale-detail-panel.scss',
})
export class AuctionSaleDetailPanel {
  readonly auctionSale = input.required<AuctionSale>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.auctionSale().id);
    this.copied.set(true);
  }
}
