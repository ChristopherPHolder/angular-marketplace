import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** What happened to one installed app and what is still ahead, from its dates. */
@Component({
  selector: 'entity-installed-app-activity',
  imports: [DatePipe, InstalledAppTitlePipe, NumberPipe, TextPipe],
  templateUrl: './installed-app-activity.html',
  styleUrl: './installed-app-activity.scss',
})
export class InstalledAppActivity {
  readonly installedApp = input.required<InstalledApp>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Installed', at: this.installedApp().installedAt },
      { label: 'Last used', at: this.installedApp().lastUsedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
