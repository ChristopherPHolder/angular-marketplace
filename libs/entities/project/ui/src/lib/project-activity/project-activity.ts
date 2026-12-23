import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectTitlePipe } from '../project-title-pipe';

/** What happened to one project and what is still ahead, from its dates. */
@Component({
  selector: 'entity-project-activity',
  imports: [DatePipe, NumberPipe, ProjectTitlePipe, TextPipe],
  templateUrl: './project-activity.html',
  styleUrl: './project-activity.scss',
})
export class ProjectActivity {
  readonly project = input.required<Project>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.project().startsAt },
      { label: 'Due', at: this.project().dueAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
