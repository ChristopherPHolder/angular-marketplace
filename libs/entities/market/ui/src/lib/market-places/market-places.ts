import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** Markets gathered by country. */
@Component({
  selector: 'entity-market-places',
  imports: [MarketLink, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-places.html',
  styleUrl: './market-places.scss',
})
export class MarketPlaces {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Market[]>();
    for (const one of this.markets()) {
      const name = one.country ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
