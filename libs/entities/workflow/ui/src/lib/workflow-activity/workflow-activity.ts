import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Workflow } from '@marketplace/entities/workflow/model';

import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** What happened to one workflow and what is still ahead, from its dates. */
@Component({
  selector: 'entity-workflow-activity',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-activity.html',
  styleUrl: './workflow-activity.scss',
})
export class WorkflowActivity {
  readonly workflow = input.required<Workflow>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Last run', at: this.workflow().lastRunAt },
      { label: 'Changed', at: this.workflow().updatedAt },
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
