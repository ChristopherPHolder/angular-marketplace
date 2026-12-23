import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SEASON_STATUSES, Season } from '@marketplace/entities/season/model';

/** How many season tickets there are of each kind and what they add up to. */
@Component({
  selector: 'entity-season-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './season-breakdown.html',
  styleUrl: './season-breakdown.scss',
})
export class SeasonBreakdown {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      SEASON_STATUSES;
    const all = this.seasons();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.atMost ?? 0), 0),
      };
    });
  });
}
