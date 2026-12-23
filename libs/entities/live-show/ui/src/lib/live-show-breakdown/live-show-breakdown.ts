import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  LIVE_SHOW_STATUSES,
  LiveShow,
} from '@marketplace/entities/live-show/model';

/** How many live shows there are of each kind and what they add up to. */
@Component({
  selector: 'entity-live-show-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './live-show-breakdown.html',
  styleUrl: './live-show-breakdown.scss',
})
export class LiveShowBreakdown {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      LIVE_SHOW_STATUSES;
    const all = this.liveShows();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.minutes ?? 0), 0),
      };
    });
  });
}
