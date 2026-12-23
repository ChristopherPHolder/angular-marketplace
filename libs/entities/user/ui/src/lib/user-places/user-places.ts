import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { User } from '@marketplace/entities/user/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserTitlePipe } from '../user-title-pipe';

/** People gathered by city. */
@Component({
  selector: 'entity-user-places',
  imports: [MarketLink, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-places.html',
  styleUrl: './user-places.scss',
})
export class UserPlaces {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, User[]>();
    for (const one of this.users()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
