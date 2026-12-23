import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SHIFT_STATUSES,
  SHIFT_TEAM_OPTIONS,
  Shift,
} from '@marketplace/entities/shift/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** Shifts in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-shift-board',
  imports: [DatePipe, MarketLink, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-board.html',
  styleUrl: './shift-board.scss',
})
export class ShiftBoard {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SHIFT_STATUSES.map((status) => {
      const all = this.shifts().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.breakMinutes ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;
}
