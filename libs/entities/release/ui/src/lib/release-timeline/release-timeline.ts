import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** Releases in the order of planned for, month by month. */
@Component({
  selector: 'entity-release-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-timeline.html',
  styleUrl: './release-timeline.scss',
})
export class ReleaseTimeline {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.releases()
      .filter((one) => one.plannedAt)
      .sort((a, b) => (a.plannedAt ?? '').localeCompare(b.plannedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Release[]>();
    for (const one of dated) {
      const month = (one.plannedAt ?? '').slice(0, 7);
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
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;
}
