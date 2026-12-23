import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { JobApplication } from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Applicants gathered by city. */
@Component({
  selector: 'entity-job-application-places',
  imports: [JobApplicationTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './job-application-places.html',
  styleUrl: './job-application-places.scss',
})
export class JobApplicationPlaces {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, JobApplication[]>();
    for (const one of this.jobApplications()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
