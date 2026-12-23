import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';

import { AbsenceLabel } from '../absence-label/absence-label';
import { AbsenceTitlePipe } from '../absence-title-pipe';

/** One absence on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-absence-print-sheet',
  imports: [AbsenceLabel, AbsenceTitlePipe, DatePipe, TextPipe],
  templateUrl: './absence-print-sheet.html',
  styleUrl: './absence-print-sheet.scss',
})
export class AbsencePrintSheet {
  readonly absence = input.required<Absence>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
