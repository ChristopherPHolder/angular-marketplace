import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Incident } from '@marketplace/entities/incident/model';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** What happened to one incident and what is still ahead, from its dates. */
@Component({
  selector: 'entity-incident-activity',
  imports: [DatePipe, IncidentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './incident-activity.html',
  styleUrl: './incident-activity.scss',
})
export class IncidentActivity {
  readonly incident = input.required<Incident>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Started', at: this.incident().startedAt },
      { label: 'Solved', at: this.incident().resolvedAt },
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
