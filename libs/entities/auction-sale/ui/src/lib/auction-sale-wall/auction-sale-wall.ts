import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** The auctions by their picture, large enough to recognise. */
@Component({
  selector: 'entity-auction-sale-wall',
  imports: [AuctionSaleTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './auction-sale-wall.html',
  styleUrl: './auction-sale-wall.scss',
})
export class AuctionSaleWall {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.auctionSales().filter((one) => one.cover),
  );
  protected readonly without = computed(
    () => this.auctionSales().length - this.pictured().length,
  );
}
