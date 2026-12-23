import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Absences in the order of first day, month by month. */
@Component({
  selector: 'entity-absence-timeline',
  imports: [AbsenceTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './absence-timeline.html',
  styleUrl: './absence-timeline.scss',
})
export class AbsenceTimeline {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.absences()
      .filter((one) => one.from)
      .sort((a, b) => (a.from ?? '').localeCompare(b.from ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Absence[]>();
    for (const one of dated) {
      const month = (one.from ?? '').slice(0, 7);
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
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;
}
