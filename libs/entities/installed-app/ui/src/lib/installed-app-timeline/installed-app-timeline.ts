import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Installed apps in the order of installed, month by month. */
@Component({
  selector: 'entity-installed-app-timeline',
  imports: [DatePipe, InstalledAppTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './installed-app-timeline.html',
  styleUrl: './installed-app-timeline.scss',
})
export class InstalledAppTimeline {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.installedApps()
      .filter((one) => one.installedAt)
      .sort((a, b) => (a.installedAt ?? '').localeCompare(b.installedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, InstalledApp[]>();
    for (const one of dated) {
      const month = (one.installedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
