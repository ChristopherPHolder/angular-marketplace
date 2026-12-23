import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';

import { ShiftLabel } from '../shift-label/shift-label';
import { ShiftTitlePipe } from '../shift-title-pipe';

/** One shift on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-shift-print-sheet',
  imports: [DatePipe, NumberPipe, ShiftLabel, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-print-sheet.html',
  styleUrl: './shift-print-sheet.scss',
})
export class ShiftPrintSheet {
  readonly shift = input.required<Shift>();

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
