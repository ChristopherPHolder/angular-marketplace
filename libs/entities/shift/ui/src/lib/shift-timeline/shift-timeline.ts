import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** Shifts in the order of starts, month by month. */
@Component({
  selector: 'entity-shift-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-timeline.html',
  styleUrl: './shift-timeline.scss',
})
export class ShiftTimeline {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.shifts()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Shift[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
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
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;
}
