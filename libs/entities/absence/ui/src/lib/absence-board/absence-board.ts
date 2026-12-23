import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  ABSENCE_STATUSES,
  Absence,
} from '@marketplace/entities/absence/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Absences in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-absence-board',
  imports: [AbsenceTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './absence-board.html',
  styleUrl: './absence-board.scss',
})
export class AbsenceBoard {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ABSENCE_STATUSES.map((status) => {
      const all = this.absences().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;
}
