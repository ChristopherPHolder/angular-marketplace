import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  RELEASE_STATUSES,
  Release,
} from '@marketplace/entities/release/model';

/** How many releases there are of each kind and what they add up to. */
@Component({
  selector: 'entity-release-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './release-breakdown.html',
  styleUrl: './release-breakdown.scss',
})
export class ReleaseBreakdown {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? RELEASE_STATUSES : RELEASE_KIND_OPTIONS;
    const all = this.releases();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.changes ?? 0), 0),
      };
    });
  });
}
