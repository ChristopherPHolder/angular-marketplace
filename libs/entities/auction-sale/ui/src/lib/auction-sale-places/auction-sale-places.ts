import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Auctions gathered by city. */
@Component({
  selector: 'entity-auction-sale-places',
  imports: [AuctionSaleTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './auction-sale-places.html',
  styleUrl: './auction-sale-places.scss',
})
export class AuctionSalePlaces {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, AuctionSale[]>();
    for (const one of this.auctionSales()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
