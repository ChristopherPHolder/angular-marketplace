import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** Connected sources in the order of last asked, month by month. */
@Component({
  selector: 'entity-source-connection-timeline',
  imports: [
    DatePipe,
    MarketLink,
    NumberPipe,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-timeline.html',
  styleUrl: './source-connection-timeline.scss',
})
export class SourceConnectionTimeline {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.sourceConnections()
      .filter((one) => one.lastRunAt)
      .sort((a, b) => (a.lastRunAt ?? '').localeCompare(b.lastRunAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, SourceConnection[]>();
    for (const one of dated) {
      const month = (one.lastRunAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;
}
