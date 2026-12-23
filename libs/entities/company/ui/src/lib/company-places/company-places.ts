import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Company } from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyTitlePipe } from '../company-title-pipe';

/** Companies gathered by city. */
@Component({
  selector: 'entity-company-places',
  imports: [CompanyTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './company-places.html',
  styleUrl: './company-places.scss',
})
export class CompanyPlaces {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Company[]>();
    for (const one of this.companies()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
