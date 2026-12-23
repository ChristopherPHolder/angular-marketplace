import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** All shifts as one table for paper, with sums below. */
@Component({
  selector: 'entity-shift-list-sheet',
  imports: [DatePipe, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-list-sheet.html',
  styleUrl: './shift-list-sheet.scss',
})
export class ShiftListSheet {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.shifts();
    return {
      breakMinutes: all.reduce(
        (total, one) => total + (one.breakMinutes ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
