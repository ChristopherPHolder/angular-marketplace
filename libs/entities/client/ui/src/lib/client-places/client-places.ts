import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** Clients gathered by country. */
@Component({
  selector: 'entity-client-places',
  imports: [ClientTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './client-places.html',
  styleUrl: './client-places.scss',
})
export class ClientPlaces {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Client[]>();
    for (const one of this.clients()) {
      const name = one.country ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
