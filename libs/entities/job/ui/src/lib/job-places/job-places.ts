import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Job } from '@marketplace/entities/job/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobTitlePipe } from '../job-title-pipe';

/** Jobs gathered by city. */
@Component({
  selector: 'entity-job-places',
  imports: [JobTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './job-places.html',
  styleUrl: './job-places.scss',
})
export class JobPlaces {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Job[]>();
    for (const one of this.jobs()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
