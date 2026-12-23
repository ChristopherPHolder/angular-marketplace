import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Ticket } from '@marketplace/entities/ticket/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** Tickets gathered by place. */
@Component({
  selector: 'entity-ticket-places',
  imports: [MarketLink, NumberPipe, TextPipe, TicketTitlePipe],
  templateUrl: './ticket-places.html',
  styleUrl: './ticket-places.scss',
})
export class TicketPlaces {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Ticket[]>();
    for (const one of this.tickets()) {
      const name = one.placeId ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
