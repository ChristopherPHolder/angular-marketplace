import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SHIFT_STATUSES,
  SHIFT_TEAM_OPTIONS,
  Shift,
} from '@marketplace/entities/shift/model';

/** How many shifts there are of each kind and what they add up to. */
@Component({
  selector: 'entity-shift-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './shift-breakdown.html',
  styleUrl: './shift-breakdown.scss',
})
export class ShiftBreakdown {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'team'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SHIFT_STATUSES : SHIFT_TEAM_OPTIONS;
    const all = this.shifts();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.breakMinutes ?? 0), 0),
      };
    });
  });
}
