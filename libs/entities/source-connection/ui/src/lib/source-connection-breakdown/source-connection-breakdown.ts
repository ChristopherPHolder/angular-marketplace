import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';

/** How many connected sources there are of each kind and what they add up to. */
@Component({
  selector: 'entity-source-connection-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './source-connection-breakdown.html',
  styleUrl: './source-connection-breakdown.scss',
})
export class SourceConnectionBreakdown {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'schedule'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? SOURCE_CONNECTION_STATUSES
        : SOURCE_CONNECTION_SCHEDULE_OPTIONS;
    const all = this.sourceConnections();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.items ?? 0), 0),
      };
    });
  });
}
