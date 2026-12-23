import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';

import { AbsenceTitlePipe } from '../absence-title-pipe';

/** All absences as one table for paper, with sums below. */
@Component({
  selector: 'entity-absence-list-sheet',
  imports: [AbsenceTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './absence-list-sheet.html',
  styleUrl: './absence-list-sheet.scss',
})
export class AbsenceListSheet {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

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
