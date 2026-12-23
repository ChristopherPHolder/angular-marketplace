import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Venue } from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueTitlePipe } from '../venue-title-pipe';

/** Halls gathered by city. */
@Component({
  selector: 'entity-venue-places',
  imports: [MarketLink, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-places.html',
  styleUrl: './venue-places.scss',
})
export class VenuePlaces {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Venue[]>();
    for (const one of this.venues()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
