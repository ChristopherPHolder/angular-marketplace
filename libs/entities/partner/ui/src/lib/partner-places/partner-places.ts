import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Partner } from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** Partners gathered by city. */
@Component({
  selector: 'entity-partner-places',
  imports: [MarketLink, NumberPipe, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-places.html',
  styleUrl: './partner-places.scss',
})
export class PartnerPlaces {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Partner[]>();
    for (const one of this.partners()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
