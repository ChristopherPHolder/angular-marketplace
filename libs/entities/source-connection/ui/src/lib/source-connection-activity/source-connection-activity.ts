import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SourceConnection } from '@marketplace/entities/source-connection/model';

import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** What happened to one connected source and what is still ahead, from its dates. */
@Component({
  selector: 'entity-source-connection-activity',
  imports: [DatePipe, NumberPipe, SourceConnectionTitlePipe, TextPipe],
  templateUrl: './source-connection-activity.html',
  styleUrl: './source-connection-activity.scss',
})
export class SourceConnectionActivity {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Last asked', at: this.sourceConnection().lastRunAt }]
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
