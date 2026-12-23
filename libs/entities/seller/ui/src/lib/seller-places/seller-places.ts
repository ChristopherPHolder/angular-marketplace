import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** Sellers gathered by city. */
@Component({
  selector: 'entity-seller-places',
  imports: [MarketLink, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-places.html',
  styleUrl: './seller-places.scss',
})
export class SellerPlaces {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Seller[]>();
    for (const one of this.sellers()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
