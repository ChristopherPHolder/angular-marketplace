import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  ABSENCE_STATUSES,
  Absence,
} from '@marketplace/entities/absence/model';

/** How many absences there are of each kind. */
@Component({
  selector: 'entity-absence-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './absence-breakdown.html',
  styleUrl: './absence-breakdown.scss',
})
export class AbsenceBreakdown {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? ABSENCE_STATUSES : ABSENCE_KIND_OPTIONS;
    const all = this.absences();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
