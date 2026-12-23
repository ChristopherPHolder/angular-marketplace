import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideTitlePipe } from '../guide-title-pipe';

/** Guides gathered by place. */
@Component({
  selector: 'entity-guide-places',
  imports: [GuideTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './guide-places.html',
  styleUrl: './guide-places.scss',
})
export class GuidePlaces {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Guide[]>();
    for (const one of this.guides()) {
      const name = one.place ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
