import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Shift } from '@marketplace/entities/shift/model';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** What happened to one shift and what is still ahead, from its dates. */
@Component({
  selector: 'entity-shift-activity',
  imports: [DatePipe, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-activity.html',
  styleUrl: './shift-activity.scss',
})
export class ShiftActivity {
  readonly shift = input.required<Shift>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.shift().startsAt },
      { label: 'Ends', at: this.shift().endsAt },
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
