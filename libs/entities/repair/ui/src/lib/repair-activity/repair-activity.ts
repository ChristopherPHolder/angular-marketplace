import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairTitlePipe } from '../repair-title-pipe';

/** What happened to one repair and what is still ahead, from its dates. */
@Component({
  selector: 'entity-repair-activity',
  imports: [DatePipe, NumberPipe, RepairTitlePipe, TextPipe],
  templateUrl: './repair-activity.html',
  styleUrl: './repair-activity.scss',
})
export class RepairActivity {
  readonly repair = input.required<Repair>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Received', at: this.repair().receivedAt },
      { label: 'Promised for', at: this.repair().promisedAt },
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
